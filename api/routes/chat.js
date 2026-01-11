/**
 * Chat Routes
 * API endpoints for the AI booking agent
 */

const express = require("express");
const router = express.Router();
const {
  sendMessage,
  getHistory,
  getConversation,
  startConversation,
  deleteConversation,
  textToSpeech,
  getGreetingMessage,
} = require("../controllers/chatController");
const { isLoggedIn } = require("../middlewares/user");

/**
 * Optional auth middleware - allows both authenticated and guest users
 */
const optionalAuth = async (req, res, next) => {
  try {
    const token =
      req.cookies.token ||
      (req.header("Authorization")?.replace("Bearer ", "") || null);

    if (token) {
      const jwt = require("jsonwebtoken");
      const User = require("../models/User");

      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
      } catch (err) {
        // Token invalid, continue as guest
        req.user = null;
      }
    } else {
      req.user = null;
    }

    next();
  } catch (error) {
    req.user = null;
    next();
  }
};

// Public routes (work for both guests and authenticated users)

// Get initial greeting
router.get("/greeting", getGreetingMessage);

// Start a new conversation
router.post("/new", optionalAuth, startConversation);

// Send a message to the AI agent
router.post("/message", optionalAuth, sendMessage);

// Get a specific conversation (by ID)
router.get("/conversation/:id", optionalAuth, getConversation);

// Text-to-speech conversion
router.post("/tts", textToSpeech);

// Protected routes (require authentication)

// Get user's conversation history
router.get("/history", isLoggedIn, getHistory);

// Delete a conversation
router.delete("/history/:id", isLoggedIn, deleteConversation);

module.exports = router;
