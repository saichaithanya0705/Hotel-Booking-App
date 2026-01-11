/**
 * Chat Controller
 * Handles all chat-related API endpoints
 */

const Conversation = require("../models/Conversation");
const { processMessage, getGreeting, canSearch, canBook } = require("../services/aiAgentService");
const { searchHotels, formatHotelForChat, getHotelById, calculatePrice } = require("../services/hotelSearchService");
const { createAgentBooking, generateBookingSummary, generateConfirmationPrompt } = require("../services/bookingAgentService");
const { textToSpeechBase64, cleanTextForTTS } = require("../services/elevenLabsService");
const crypto = require("crypto");

/**
 * Send a message to the AI agent
 * POST /chat/message
 */
exports.sendMessage = async (req, res) => {
  try {
    const { message, sessionId: clientSessionId } = req.body;
    const userId = req.user?.id || null;

    // Generate or use session ID
    const sessionId = clientSessionId || crypto.randomUUID();

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    // Find or create conversation
    let conversation = await Conversation.findOrCreateConversation(userId, sessionId);

    // Add user message to conversation
    conversation.addMessage("user", message.trim());

    // Process with AI
    let aiResult = await processMessage(message.trim(), conversation);

    if (!aiResult.success) {
      return res.status(500).json({
        success: false,
        error: aiResult.error || "Failed to process message",
      });
    }

    const aiResponse = aiResult.response;
    let searchResults = null;
    let bookingResult = null;
    let hotels = [];

    console.log("🤖 AI Response:", {
      action: aiResponse.action,
      readyToSearch: aiResponse.readyToSearch,
      data: aiResponse.data,
    });

    // Update conversation state with extracted data
    if (aiResponse.data) {
      const stateUpdates = {};
      if (aiResponse.data.location) stateUpdates.location = aiResponse.data.location;
      if (aiResponse.data.hotelName) stateUpdates.hotelName = aiResponse.data.hotelName;
      if (aiResponse.data.checkIn) stateUpdates.checkIn = new Date(aiResponse.data.checkIn);
      if (aiResponse.data.checkOut) stateUpdates.checkOut = new Date(aiResponse.data.checkOut);
      if (aiResponse.data.guests) stateUpdates.guests = aiResponse.data.guests;
      if (aiResponse.data.budget) stateUpdates.budget = aiResponse.data.budget;
      if (aiResponse.data.guestName) stateUpdates.guestName = aiResponse.data.guestName;
      if (aiResponse.data.phone) stateUpdates.phone = aiResponse.data.phone;

      if (Object.keys(stateUpdates).length > 0) {
        conversation.updateState(stateUpdates);
      }
    }

    // Determine if we should search - either AI says so OR we have enough info
    const state = conversation.state;
    const hasEnoughInfoToSearch = (state.location || state.hotelName) &&
                                   state.checkIn &&
                                   state.checkOut &&
                                   state.guests;

    const shouldSearch = (aiResponse.action === "search" ||
                          aiResponse.readyToSearch ||
                          (hasEnoughInfoToSearch && !state.searchResults?.length));

    // Handle actions
    if (shouldSearch) {
      // Perform hotel search
      conversation.updateState({ stage: "SEARCHING" });

      // Use hotel name as search term if provided, otherwise use location
      const searchLocation = state.hotelName || state.location;

      console.log("🔍 Starting hotel search with state:", {
        searchLocation,
        location: state.location,
        hotelName: state.hotelName,
        checkIn: state.checkIn,
        checkOut: state.checkOut,
        guests: state.guests,
        budget: state.budget,
      });

      searchResults = await searchHotels({
        location: searchLocation,
        checkIn: state.checkIn,
        checkOut: state.checkOut,
        guests: state.guests,
        budget: state.budget,
      });

      console.log("📊 Search results:", {
        success: searchResults.success,
        count: searchResults.hotels?.length || 0,
      });

      if (searchResults.success && searchResults.hotels.length > 0) {
        conversation.updateState({
          stage: "SHOWING_RESULTS",
          searchResults: searchResults.hotels.map(h => h._id),
        });

        hotels = searchResults.hotels.map((hotel, i) =>
          formatHotelForChat(
            hotel,
            i,
            conversation.state.checkIn,
            conversation.state.checkOut
          )
        );

        // Get updated AI response with search results
        aiResult = await processMessage(
          `I found ${hotels.length} hotels. Please present these to the user.`,
          conversation,
          searchResults.hotels
        );

        if (aiResult.success) {
          aiResult.response.hotels = hotels;
        }
      } else {
        aiResult.response = {
          ...aiResult.response,
          message: `I couldn't find any available hotels in ${conversation.state.location} for your dates. Would you like to try different dates or another location?`,
          hotels: [],
        };
      }
    }

    // Handle hotel selection
    if (aiResponse.data?.selectedHotelIndex && conversation.state.searchResults?.length > 0) {
      const index = aiResponse.data.selectedHotelIndex - 1;
      if (index >= 0 && index < conversation.state.searchResults.length) {
        const selectedHotelId = conversation.state.searchResults[index];
        conversation.updateState({
          stage: "COLLECTING_BOOKING_INFO",
          selectedHotel: selectedHotelId,
        });
      }
    }

    // Auto-select hotel if only one result and user wants to book
    if (!conversation.state.selectedHotel &&
        conversation.state.searchResults?.length === 1 &&
        (aiResponse.action === "confirm_booking" ||
         aiResponse.action === "collect_booking_info" ||
         message.toLowerCase().includes("book"))) {
      conversation.updateState({
        stage: "COLLECTING_BOOKING_INFO",
        selectedHotel: conversation.state.searchResults[0],
      });
    }

    // Handle booking confirmation
    if (aiResponse.action === "confirm_booking" ||
        (conversation.state.stage === "COLLECTING_BOOKING_INFO" &&
         aiResponse.data?.guestName &&
         aiResponse.data?.phone)) {

      const state = conversation.state;

      if (state.selectedHotel && state.guestName && state.phone) {
        const hotel = await getHotelById(state.selectedHotel);

        if (hotel.success) {
          const confirmationMessage = generateConfirmationPrompt(
            hotel.hotel,
            state.checkIn,
            state.checkOut,
            state.guests,
            state.guestName,
            state.phone
          );

          conversation.updateState({ stage: "CONFIRMING_BOOKING" });
          aiResult.response.message = confirmationMessage;
          aiResult.response.action = "confirm_booking";
          aiResult.response.pendingBooking = {
            hotel: formatHotelForChat(hotel.hotel, 0, state.checkIn, state.checkOut),
            guestName: state.guestName,
            phone: state.phone,
          };
        }
      }
    }

    // Handle create booking (user confirmed)
    const shouldCreateBooking = aiResponse.action === "create_booking" ||
        (conversation.state.stage === "CONFIRMING_BOOKING" &&
         (message.toLowerCase().includes("yes") ||
          message.toLowerCase().includes("confirm") ||
          message.toLowerCase().includes("book")));

    // Also create booking if we have all info and user confirms
    const hasAllBookingInfo = userId &&
        conversation.state.selectedHotel &&
        conversation.state.guestName &&
        conversation.state.phone &&
        conversation.state.checkIn &&
        conversation.state.checkOut;

    if (shouldCreateBooking || (hasAllBookingInfo && aiResponse.action === "confirm_booking")) {
      const state = conversation.state;

      if (userId && state.selectedHotel && state.guestName && state.phone) {
        bookingResult = await createAgentBooking({
          userId,
          hotelId: state.selectedHotel,
          checkIn: state.checkIn,
          checkOut: state.checkOut,
          guests: state.guests,
          guestName: state.guestName,
          phone: state.phone,
        });

        if (bookingResult.success) {
          conversation.updateState({ stage: "BOOKING_COMPLETE" });
          aiResult.response.message = generateBookingSummary(bookingResult.booking);
          aiResult.response.booking = bookingResult.booking;
          aiResult.response.action = "booking_complete";
        } else {
          aiResult.response.message = `I'm sorry, I couldn't complete the booking: ${bookingResult.error}. Would you like to try again?`;
          aiResult.response.error = bookingResult.error;
        }
      } else if (!userId) {
        aiResult.response.message = "You need to be logged in to complete a booking. Please log in and try again.";
        aiResult.response.requiresLogin = true;
      }
    }

    // Add assistant response to conversation
    conversation.addMessage("assistant", aiResult.response.message, {
      hotels: hotels.length > 0 ? hotels.map(h => h.id) : undefined,
      booking: bookingResult?.booking?.id,
      action: aiResult.response.action,
    });

    // Save conversation
    await conversation.save();

    // Prepare response
    const response = {
      success: true,
      message: aiResult.response.message,
      action: aiResult.response.action || "none",
      sessionId,
      conversationId: conversation._id,
      state: {
        stage: conversation.state.stage,
        location: conversation.state.location,
        checkIn: conversation.state.checkIn,
        checkOut: conversation.state.checkOut,
        guests: conversation.state.guests,
        budget: conversation.state.budget,
        hasSelectedHotel: !!conversation.state.selectedHotel,
      },
    };

    // Include hotels if found
    if (hotels.length > 0) {
      response.hotels = hotels;
    }

    // Include booking if created
    if (bookingResult?.booking) {
      response.booking = bookingResult.booking;
    }

    // Include missing fields for client UI
    if (aiResult.response.missingFields) {
      response.missingFields = aiResult.response.missingFields;
    }

    res.status(200).json(response);

  } catch (error) {
    console.error("Chat Controller Error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      details: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

/**
 * Get conversation history
 * GET /chat/history
 */
exports.getHistory = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { sessionId } = req.query;

    if (!userId && !sessionId) {
      return res.status(400).json({
        success: false,
        error: "User ID or session ID required",
      });
    }

    const query = userId
      ? { user: userId }
      : { sessionId };

    const conversations = await Conversation.find(query)
      .sort({ updatedAt: -1 })
      .limit(10)
      .populate("state.selectedHotel", "title address photos price")
      .populate("state.searchResults", "title address photos price");

    res.status(200).json({
      success: true,
      conversations: conversations.map(conv => ({
        id: conv._id,
        messages: conv.messages,
        state: conv.state,
        createdAt: conv.createdAt,
        updatedAt: conv.updatedAt,
      })),
    });

  } catch (error) {
    console.error("Get History Error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch conversation history",
    });
  }
};

/**
 * Get a specific conversation
 * GET /chat/conversation/:id
 */
exports.getConversation = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const { sessionId } = req.query;

    const conversation = await Conversation.findById(id)
      .populate("state.selectedHotel", "title address photos price")
      .populate("state.searchResults", "title address photos price");

    if (!conversation) {
      return res.status(404).json({
        success: false,
        error: "Conversation not found",
      });
    }

    // Verify ownership
    if (conversation.user && conversation.user.toString() !== userId) {
      if (conversation.sessionId !== sessionId) {
        return res.status(403).json({
          success: false,
          error: "Access denied",
        });
      }
    }

    res.status(200).json({
      success: true,
      conversation: {
        id: conversation._id,
        messages: conversation.messages,
        state: conversation.state,
        createdAt: conversation.createdAt,
        updatedAt: conversation.updatedAt,
      },
    });

  } catch (error) {
    console.error("Get Conversation Error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch conversation",
    });
  }
};

/**
 * Start a new conversation
 * POST /chat/new
 */
exports.startConversation = async (req, res) => {
  try {
    const userId = req.user?.id || null;
    const sessionId = crypto.randomUUID();

    const conversation = await Conversation.create({
      user: userId,
      sessionId,
      messages: [{
        role: "assistant",
        content: getGreeting(),
        timestamp: new Date(),
      }],
      state: { stage: "IDLE" },
    });

    res.status(201).json({
      success: true,
      conversationId: conversation._id,
      sessionId,
      greeting: conversation.messages[0].content,
    });

  } catch (error) {
    console.error("Start Conversation Error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to start conversation",
    });
  }
};

/**
 * Delete a conversation
 * DELETE /chat/history/:id
 */
exports.deleteConversation = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const conversation = await Conversation.findById(id);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        error: "Conversation not found",
      });
    }

    // Verify ownership
    if (conversation.user && conversation.user.toString() !== userId) {
      return res.status(403).json({
        success: false,
        error: "Access denied",
      });
    }

    await Conversation.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Conversation deleted",
    });

  } catch (error) {
    console.error("Delete Conversation Error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to delete conversation",
    });
  }
};

/**
 * Convert text to speech
 * POST /chat/tts
 */
exports.textToSpeech = async (req, res) => {
  try {
    const { text, voiceId } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        error: "Text is required",
      });
    }

    // Clean text for TTS
    const cleanedText = cleanTextForTTS(text);

    // Generate audio
    const audioBase64 = await textToSpeechBase64(cleanedText, { voiceId });

    res.status(200).json({
      success: true,
      audio: audioBase64,
      format: "audio/mpeg",
    });

  } catch (error) {
    console.error("TTS Error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to generate speech",
      details: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

/**
 * Get initial greeting
 * GET /chat/greeting
 */
exports.getGreetingMessage = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      greeting: getGreeting(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to get greeting",
    });
  }
};
