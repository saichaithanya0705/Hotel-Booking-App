/**
 * Booking Agent Service
 * Handles automated booking creation through the chatbot
 */

const Booking = require("../models/Booking");
const Place = require("../models/Place");
const { checkAvailability, calculatePrice } = require("./hotelSearchService");

/**
 * Create a booking through the AI agent
 * @param {Object} params - Booking parameters
 * @param {string} params.userId - User ID (required for authenticated users)
 * @param {string} params.hotelId - Hotel/Place ID
 * @param {Date} params.checkIn - Check-in date
 * @param {Date} params.checkOut - Check-out date
 * @param {number} params.guests - Number of guests
 * @param {string} params.guestName - Guest name
 * @param {string} params.phone - Contact phone number
 */
const createAgentBooking = async ({
  userId,
  hotelId,
  checkIn,
  checkOut,
  guests,
  guestName,
  phone,
}) => {
  try {
    // Validate required fields
    if (!hotelId || !checkIn || !checkOut || !guestName || !phone) {
      return {
        success: false,
        error: "Missing required booking information",
        missingFields: [
          !hotelId && "hotel",
          !checkIn && "checkIn",
          !checkOut && "checkOut",
          !guestName && "guestName",
          !phone && "phone",
        ].filter(Boolean),
      };
    }

    // Get the hotel details
    const hotel = await Place.findById(hotelId);
    if (!hotel) {
      return {
        success: false,
        error: "Hotel not found",
      };
    }

    // Check availability
    const availability = await checkAvailability(hotelId, checkIn, checkOut);
    if (!availability.success || !availability.available) {
      return {
        success: false,
        error: "Sorry, this hotel is not available for the selected dates",
        conflictingBooking: availability.conflictingBooking,
      };
    }

    // Check guest capacity
    if (guests && guests > hotel.maxGuests) {
      return {
        success: false,
        error: `This hotel can accommodate a maximum of ${hotel.maxGuests} guests`,
      };
    }

    // Calculate price
    const pricing = calculatePrice(hotel.price, checkIn, checkOut);

    // Create the booking
    const booking = await Booking.create({
      user: userId,
      place: hotelId,
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      name: guestName,
      phone: phone,
      numberOfGuests: guests || 1,
      price: pricing.totalPrice,
    });

    // Populate the booking with hotel details
    await booking.populate("place");

    return {
      success: true,
      booking: {
        id: booking._id,
        hotel: {
          id: hotel._id,
          title: hotel.title,
          address: hotel.address,
          photo: hotel.photos?.[0],
        },
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guestName: booking.name,
        phone: booking.phone,
        nights: pricing.nights,
        pricePerNight: pricing.pricePerNight,
        totalPrice: booking.price,
      },
      message: `Booking confirmed at ${hotel.title}!`,
    };
  } catch (error) {
    console.error("Booking Agent Error:", error);
    return {
      success: false,
      error: error.message || "Failed to create booking",
    };
  }
};

/**
 * Generate a booking summary for the chat
 */
const generateBookingSummary = (booking) => {
  const checkInDate = new Date(booking.checkIn).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const checkOutDate = new Date(booking.checkOut).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
🎉 **Booking Confirmed!**

📍 **Hotel:** ${booking.hotel.title}
📌 **Address:** ${booking.hotel.address}

📅 **Check-in:** ${checkInDate}
📅 **Check-out:** ${checkOutDate}
🌙 **Nights:** ${booking.nights}

👤 **Guest Name:** ${booking.guestName}
📞 **Phone:** ${booking.phone}

💰 **Price Details:**
   - Per Night: ₹${booking.pricePerNight}
   - Total: ₹${booking.totalPrice}

Your booking reference ID: **${booking.id}**

You can view your booking in 'My Bookings' section.
  `.trim();
};

/**
 * Generate a pre-booking confirmation message
 */
const generateConfirmationPrompt = (hotel, checkIn, checkOut, guests, guestName, phone) => {
  const pricing = calculatePrice(hotel.price, checkIn, checkOut);
  const checkInDate = new Date(checkIn).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const checkOutDate = new Date(checkOut).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return `
Please confirm your booking details:

🏨 **${hotel.title}**
📍 ${hotel.address}

📅 ${checkInDate} → ${checkOutDate} (${pricing.nights} nights)
👥 ${guests} guest${guests > 1 ? "s" : ""}
👤 Name: ${guestName}
📞 Phone: ${phone}

💰 **Total: ₹${pricing.totalPrice}** (₹${pricing.pricePerNight}/night)

Would you like to confirm this booking?
  `.trim();
};

/**
 * Cancel a booking (for future use)
 */
const cancelAgentBooking = async (bookingId, userId) => {
  try {
    const booking = await Booking.findOne({
      _id: bookingId,
      user: userId,
    });

    if (!booking) {
      return {
        success: false,
        error: "Booking not found or you don't have permission to cancel it",
      };
    }

    // Check if booking can be cancelled (e.g., not already past check-in)
    if (new Date(booking.checkIn) < new Date()) {
      return {
        success: false,
        error: "Cannot cancel a booking that has already started",
      };
    }

    await Booking.findByIdAndDelete(bookingId);

    return {
      success: true,
      message: "Booking cancelled successfully",
    };
  } catch (error) {
    console.error("Cancel Booking Error:", error);
    return {
      success: false,
      error: error.message || "Failed to cancel booking",
    };
  }
};

module.exports = {
  createAgentBooking,
  generateBookingSummary,
  generateConfirmationPrompt,
  cancelAgentBooking,
};
