const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ["user", "assistant", "system"],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  metadata: {
    hotels: [{ type: mongoose.Schema.ObjectId, ref: "Place" }],
    booking: { type: mongoose.Schema.ObjectId, ref: "Booking" },
    action: String, // 'search', 'book', 'confirm', etc.
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const conversationStateSchema = new mongoose.Schema({
  stage: {
    type: String,
    enum: [
      "IDLE",
      "GATHERING_INFO",
      "SEARCHING",
      "SHOWING_RESULTS",
      "COLLECTING_BOOKING_INFO",
      "CONFIRMING_BOOKING",
      "BOOKING_COMPLETE",
    ],
    default: "IDLE",
  },
  location: String,
  hotelName: String,
  checkIn: Date,
  checkOut: Date,
  guests: Number,
  budget: Number,
  selectedHotel: { type: mongoose.Schema.ObjectId, ref: "Place" },
  searchResults: [{ type: mongoose.Schema.ObjectId, ref: "Place" }],
  guestName: String,
  phone: String,
  pendingAction: String,
});

const conversationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      default: null, // null for guest users
    },
    sessionId: {
      type: String,
      required: true,
      index: true,
    },
    messages: [messageSchema],
    state: {
      type: conversationStateSchema,
      default: () => ({ stage: "IDLE" }),
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
conversationSchema.index({ user: 1, createdAt: -1 });
conversationSchema.index({ sessionId: 1, createdAt: -1 });

// Method to add a message
conversationSchema.methods.addMessage = function (role, content, metadata = {}) {
  this.messages.push({
    role,
    content,
    metadata,
    timestamp: new Date(),
  });
  return this;
};

// Method to update state
conversationSchema.methods.updateState = function (updates) {
  Object.assign(this.state, updates);
  return this;
};

// Method to get last N messages for context
conversationSchema.methods.getRecentMessages = function (count = 10) {
  return this.messages.slice(-count);
};

// Static method to find or create conversation
conversationSchema.statics.findOrCreateConversation = async function (
  userId,
  sessionId
) {
  let conversation = await this.findOne({
    $or: [
      { user: userId, isActive: true },
      { sessionId: sessionId, isActive: true },
    ],
  }).sort({ updatedAt: -1 });

  if (!conversation) {
    conversation = await this.create({
      user: userId || null,
      sessionId: sessionId,
      messages: [],
      state: { stage: "IDLE" },
    });
  }

  return conversation;
};

const Conversation = mongoose.model("Conversation", conversationSchema);

module.exports = Conversation;
