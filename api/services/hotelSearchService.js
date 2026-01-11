/**
 * Hotel Search Service
 * Handles database queries for finding available hotels
 */

const Place = require("../models/Place");
const Booking = require("../models/Booking");

/**
 * Search hotels by location with optional filters
 * @param {Object} params - Search parameters
 * @param {string} params.location - Location to search (required)
 * @param {Date} params.checkIn - Check-in date
 * @param {Date} params.checkOut - Check-out date
 * @param {number} params.guests - Number of guests
 * @param {number} params.budget - Maximum price per night
 * @param {number} params.limit - Maximum results to return
 */
const searchHotels = async ({
  location,
  checkIn,
  checkOut,
  guests,
  budget,
  limit = 10,
}) => {
  try {
    // Build the query
    const query = {};

    // Location filter - search in address, title, and description
    if (location) {
      query.$or = [
        { address: { $regex: location, $options: "i" } },
        { title: { $regex: location, $options: "i" } },
        { description: { $regex: location, $options: "i" } },
      ];
    }

    // Guest capacity filter
    if (guests) {
      query.maxGuests = { $gte: guests };
    }

    // Budget filter
    if (budget) {
      query.price = { $lte: budget };
    }

    console.log("🔍 Hotel Search Query:", JSON.stringify(query, null, 2));

    // Find matching hotels
    let hotels = await Place.find(query)
      .sort({ price: 1 }) // Sort by price ascending
      .limit(limit * 2); // Get extra to account for availability filtering

    console.log(`📊 Found ${hotels.length} hotels before availability filter`);

    // If no hotels found with location filter, try returning all hotels
    if (hotels.length === 0 && location) {
      console.log("🔄 No exact match, returning all available hotels");
      const allQuery = {};
      if (guests) allQuery.maxGuests = { $gte: guests };
      if (budget) allQuery.price = { $lte: budget };
      hotels = await Place.find(allQuery).sort({ price: 1 }).limit(limit * 2);
      console.log(`📊 Found ${hotels.length} hotels (all hotels)`);
    }

    // If check-in and check-out dates provided, filter by availability
    if (checkIn && checkOut && hotels.length > 0) {
      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);

      // Get all bookings that overlap with the requested dates
      const hotelIds = hotels.map((h) => h._id);
      const conflictingBookings = await Booking.find({
        place: { $in: hotelIds },
        $or: [
          // Booking starts during requested period
          {
            checkIn: { $gte: checkInDate, $lt: checkOutDate },
          },
          // Booking ends during requested period
          {
            checkOut: { $gt: checkInDate, $lte: checkOutDate },
          },
          // Booking encompasses the requested period
          {
            checkIn: { $lte: checkInDate },
            checkOut: { $gte: checkOutDate },
          },
        ],
      });

      // Get set of unavailable hotel IDs
      const unavailableIds = new Set(
        conflictingBookings.map((b) => b.place.toString())
      );

      // Filter out unavailable hotels
      hotels = hotels.filter(
        (hotel) => !unavailableIds.has(hotel._id.toString())
      );
    }

    // Limit final results
    hotels = hotels.slice(0, limit);

    return {
      success: true,
      hotels,
      count: hotels.length,
      searchParams: {
        location,
        checkIn,
        checkOut,
        guests,
        budget,
      },
    };
  } catch (error) {
    console.error("Hotel Search Error:", error);
    return {
      success: false,
      error: error.message,
      hotels: [],
      count: 0,
    };
  }
};

/**
 * Get hotel details by ID
 */
const getHotelById = async (hotelId) => {
  try {
    const hotel = await Place.findById(hotelId);
    if (!hotel) {
      return { success: false, error: "Hotel not found" };
    }
    return { success: true, hotel };
  } catch (error) {
    console.error("Get Hotel Error:", error);
    return { success: false, error: error.message };
  }
};

/**
 * Check if a hotel is available for given dates
 */
const checkAvailability = async (hotelId, checkIn, checkOut) => {
  try {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    const conflictingBooking = await Booking.findOne({
      place: hotelId,
      $or: [
        { checkIn: { $gte: checkInDate, $lt: checkOutDate } },
        { checkOut: { $gt: checkInDate, $lte: checkOutDate } },
        { checkIn: { $lte: checkInDate }, checkOut: { $gte: checkOutDate } },
      ],
    });

    return {
      success: true,
      available: !conflictingBooking,
      conflictingBooking: conflictingBooking || null,
    };
  } catch (error) {
    console.error("Availability Check Error:", error);
    return { success: false, available: false, error: error.message };
  }
};

/**
 * Calculate total price for a booking
 */
const calculatePrice = (pricePerNight, checkIn, checkOut) => {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const nights = Math.ceil(
    (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)
  );
  return {
    nights,
    pricePerNight,
    totalPrice: nights * pricePerNight,
  };
};

/**
 * Format hotel for display in chat
 */
const formatHotelForChat = (hotel, index, checkIn, checkOut) => {
  const pricing = checkIn && checkOut
    ? calculatePrice(hotel.price, checkIn, checkOut)
    : null;

  return {
    index: index + 1,
    id: hotel._id,
    title: hotel.title,
    address: hotel.address,
    price: hotel.price,
    maxGuests: hotel.maxGuests,
    perks: hotel.perks || [],
    photo: hotel.photos?.[0] || null,
    description: hotel.description?.substring(0, 100) + "...",
    pricing,
  };
};

module.exports = {
  searchHotels,
  getHotelById,
  checkAvailability,
  calculatePrice,
  formatHotelForChat,
};
