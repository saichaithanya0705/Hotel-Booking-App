/**
 * AI Agent Service
 * Handles LLM integration with OpenRouter or Ollama
 * Manages conversation flow and intent detection
 */

const OpenAI = require("openai");

// Initialize OpenAI client for OpenRouter (OpenAI-compatible API)
const getClient = () => {
  if (process.env.OPENROUTER_API_KEY) {
    return new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY,
    });
  } else if (process.env.OLLAMA_BASE_URL) {
    return new OpenAI({
      baseURL: `${process.env.OLLAMA_BASE_URL}/v1`,
      apiKey: "ollama", // Ollama doesn't require a real key
    });
  }
  throw new Error("No AI provider configured. Set OPENROUTER_API_KEY or OLLAMA_BASE_URL");
};

// System prompt that defines the agent's behavior
const SYSTEM_PROMPT = `You are a helpful hotel booking assistant for LowStay, a hotel booking platform. Your job is to help users find and book hotels.

## Your Capabilities:
1. Search for hotels by location, date, price, and guest count
2. Show available hotels from the database
3. Help users book hotels
4. Answer questions about hotel amenities and details

## Conversation Flow:
When a user wants to find a hotel, you need to gather:
- Location (required): Where they want to stay
- Check-in date (required): When they want to arrive
- Check-out date (required): When they want to leave
- Number of guests (required): How many people
- Budget (optional): Maximum price per night

## Response Format:
Always respond with a JSON object in this exact format:
{
  "message": "Your natural language response to the user",
  "action": "none" | "search" | "show_results" | "collect_booking_info" | "confirm_booking" | "create_booking",
  "data": {
    // Extracted or updated information
    "location": "string or null",
    "checkIn": "YYYY-MM-DD or null",
    "checkOut": "YYYY-MM-DD or null",
    "guests": "number or null",
    "budget": "number or null",
    "selectedHotelIndex": "number (1-based) or null",
    "guestName": "string or null",
    "phone": "string or null"
  },
  "missingFields": ["array of fields still needed"],
  "readyToSearch": true | false,
  "readyToBook": true | false
}

## Important Rules:
1. Be friendly and conversational
2. Ask for missing information one or two fields at a time, not all at once
3. When dates are mentioned relatively (like "tomorrow", "next week"), convert them to actual dates
4. Today's date is: {{TODAY_DATE}}
5. If the user mentions a hotel by number (e.g., "book the first one"), set selectedHotelIndex accordingly
6. Only set readyToSearch to true when you have location, checkIn, checkOut, and guests
7. Only set readyToBook to true when you have all booking info including name and phone
8. Always respond in the same language the user is using
9. Keep responses concise but helpful

## Examples:

User: "I need a hotel in Mumbai"
Response: {
  "message": "I'd be happy to help you find a hotel in Mumbai! When would you like to check in and check out?",
  "action": "none",
  "data": { "location": "Mumbai", "checkIn": null, "checkOut": null, "guests": null, "budget": null },
  "missingFields": ["checkIn", "checkOut", "guests"],
  "readyToSearch": false,
  "readyToBook": false
}

User: "From January 15 to 18, 2 guests"
Response: {
  "message": "Perfect! Looking for hotels in Mumbai from January 15-18 for 2 guests. Do you have a budget preference per night?",
  "action": "search",
  "data": { "location": "Mumbai", "checkIn": "2025-01-15", "checkOut": "2025-01-18", "guests": 2, "budget": null },
  "missingFields": [],
  "readyToSearch": true,
  "readyToBook": false
}`;

/**
 * Parse the AI response to extract JSON
 */
const parseAIResponse = (responseText) => {
  try {
    // Try to find JSON in the response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    // If no JSON found, create a default response
    return {
      message: responseText,
      action: "none",
      data: {},
      missingFields: [],
      readyToSearch: false,
      readyToBook: false,
    };
  } catch (error) {
    console.error("Error parsing AI response:", error);
    return {
      message: responseText,
      action: "none",
      data: {},
      missingFields: [],
      readyToSearch: false,
      readyToBook: false,
    };
  }
};

/**
 * Build conversation context from previous messages
 */
const buildContext = (conversation, currentState) => {
  const messages = [];

  // Add system prompt with today's date
  const today = new Date().toISOString().split("T")[0];
  messages.push({
    role: "system",
    content: SYSTEM_PROMPT.replace("{{TODAY_DATE}}", today),
  });

  // Add current state context if exists
  if (currentState && Object.keys(currentState).length > 0) {
    const stateContext = `
Current conversation state:
- Location: ${currentState.location || "not specified"}
- Check-in: ${currentState.checkIn ? new Date(currentState.checkIn).toLocaleDateString() : "not specified"}
- Check-out: ${currentState.checkOut ? new Date(currentState.checkOut).toLocaleDateString() : "not specified"}
- Guests: ${currentState.guests || "not specified"}
- Budget: ${currentState.budget ? `$${currentState.budget}/night` : "not specified"}
- Stage: ${currentState.stage || "IDLE"}
${currentState.searchResults?.length ? `- ${currentState.searchResults.length} hotels found in previous search` : ""}
`;
    messages.push({
      role: "system",
      content: stateContext,
    });
  }

  // Add conversation history (last 10 messages)
  const recentMessages = conversation.getRecentMessages(10);
  for (const msg of recentMessages) {
    messages.push({
      role: msg.role === "assistant" ? "assistant" : "user",
      content: msg.content,
    });
  }

  return messages;
};

/**
 * Process a user message and get AI response
 */
const processMessage = async (userMessage, conversation, searchResults = null) => {
  const client = getClient();
  const model = process.env.OPENROUTER_MODEL || process.env.OLLAMA_MODEL || "meta-llama/llama-3.2-3b-instruct:free";

  // Build context
  const messages = buildContext(conversation, conversation.state);

  // Add search results context if available
  if (searchResults && searchResults.length > 0) {
    const resultsContext = `
Here are the hotels found from the search. Present these to the user:
${searchResults.map((hotel, i) => `
${i + 1}. ${hotel.title}
   - Location: ${hotel.address}
   - Price: ₹${hotel.price}/night
   - Max Guests: ${hotel.maxGuests}
   - Amenities: ${hotel.perks?.join(", ") || "Standard amenities"}
   - ID: ${hotel._id}
`).join("")}

Ask the user which hotel they'd like to book.`;
    messages.push({
      role: "system",
      content: resultsContext,
    });
  }

  // Add the current user message
  messages.push({
    role: "user",
    content: userMessage,
  });

  try {
    const completion = await client.chat.completions.create({
      model: model,
      messages: messages,
      temperature: 0.7,
      max_tokens: 1024,
    });

    const responseText = completion.choices[0]?.message?.content || "";
    const parsed = parseAIResponse(responseText);

    return {
      success: true,
      response: parsed,
      rawResponse: responseText,
    };
  } catch (error) {
    console.error("AI Service Error:", error);
    return {
      success: false,
      error: error.message,
      response: {
        message: "I'm sorry, I encountered an error. Please try again.",
        action: "none",
        data: {},
        missingFields: [],
        readyToSearch: false,
        readyToBook: false,
      },
    };
  }
};

/**
 * Generate a greeting message
 */
const getGreeting = () => {
  const greetings = [
    "Hello! 👋 I'm your hotel booking assistant. How can I help you find the perfect stay today?",
    "Hi there! Ready to help you find an amazing hotel. Where would you like to stay?",
    "Welcome to LowStay! I can help you search for hotels and make bookings. What are you looking for?",
  ];
  return greetings[Math.floor(Math.random() * greetings.length)];
};

/**
 * Validate if we have enough info to search
 */
const canSearch = (state) => {
  return (
    state.location &&
    state.checkIn &&
    state.checkOut &&
    state.guests
  );
};

/**
 * Validate if we have enough info to book
 */
const canBook = (state) => {
  return (
    state.selectedHotel &&
    state.guestName &&
    state.phone &&
    state.checkIn &&
    state.checkOut
  );
};

module.exports = {
  processMessage,
  parseAIResponse,
  getGreeting,
  canSearch,
  canBook,
};
