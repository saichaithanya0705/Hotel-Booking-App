/**
 * ChatProvider
 * Context provider for managing chat state and actions
 */

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axios';
import { getItemFromLocalStorage, setItemsInLocalStorage } from '../utils';
import { useToast } from '../components/ui/Toast';

const ChatContext = createContext();

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const navigate = useNavigate();
  const toast = useToast();

  // Chat state
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [sessionId, setSessionId] = useState(() =>
    getItemFromLocalStorage('chatSessionId') || null
  );
  const [conversationId, setConversationId] = useState(null);
  const [conversationState, setConversationState] = useState({});

  // Voice state
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Search sync state - for updating main page
  const [searchResults, setSearchResults] = useState([]);
  const [lastSearchQuery, setLastSearchQuery] = useState(null);

  // Error state
  const [error, setError] = useState(null);

  // Initialize with greeting when first opened
  const initializeChat = useCallback(async () => {
    if (messages.length > 0) return; // Already initialized

    setIsLoading(true);
    try {
      const response = await axiosInstance.post('/chat/new');
      if (response.data.success) {
        setSessionId(response.data.sessionId);
        setConversationId(response.data.conversationId);
        setItemsInLocalStorage('chatSessionId', response.data.sessionId);

        setMessages([{
          id: Date.now(),
          role: 'assistant',
          content: response.data.greeting,
          timestamp: new Date(),
        }]);
      }
    } catch (err) {
      console.error('Failed to initialize chat:', err);
      // Fallback greeting
      setMessages([{
        id: Date.now(),
        role: 'assistant',
        content: "Hello! I'm your hotel booking assistant. How can I help you find the perfect stay today?",
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [messages.length]);

  // Open chat
  const openChat = useCallback(() => {
    setIsOpen(true);
    if (messages.length === 0) {
      initializeChat();
    }
  }, [messages.length, initializeChat]);

  // Close chat
  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Toggle chat
  const toggleChat = useCallback(() => {
    if (isOpen) {
      closeChat();
    } else {
      openChat();
    }
  }, [isOpen, openChat, closeChat]);

  // Send message
  const sendMessage = useCallback(async (messageText) => {
    if (!messageText.trim() || isLoading) return;

    setError(null);

    // Add user message immediately
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: messageText.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Show loading toast for search queries
    const lowerMessage = messageText.toLowerCase();
    let loadingToastId = null;
    if (lowerMessage.includes('find') || lowerMessage.includes('search') || lowerMessage.includes('book') || lowerMessage.includes('hotel')) {
      loadingToastId = toast.loading('Searching for hotels...');
    }

    try {
      const response = await axiosInstance.post('/chat/message', {
        message: messageText.trim(),
        sessionId,
      });

      // Dismiss loading toast
      if (loadingToastId) {
        toast.dismiss(loadingToastId);
      }

      if (response.data.success) {
        // Update session and conversation IDs
        if (response.data.sessionId) {
          setSessionId(response.data.sessionId);
          setItemsInLocalStorage('chatSessionId', response.data.sessionId);
        }
        if (response.data.conversationId) {
          setConversationId(response.data.conversationId);
        }

        // Update conversation state
        if (response.data.state) {
          setConversationState(response.data.state);
        }

        // Handle search results - sync to main page
        if (response.data.hotels && response.data.hotels.length > 0) {
          setSearchResults(response.data.hotels);
          setLastSearchQuery({
            location: response.data.state?.location,
            checkIn: response.data.state?.checkIn,
            checkOut: response.data.state?.checkOut,
            guests: response.data.state?.guests,
          });
          toast.success(`Found ${response.data.hotels.length} hotel${response.data.hotels.length > 1 ? 's' : ''}!`);
        }

        // Handle booking confirmation actions
        if (response.data.action === 'confirm_booking') {
          toast.info('Please confirm your booking details');
        }

        // Handle booking completion - redirect to success page
        if (response.data.action === 'booking_complete' && response.data.booking) {
          toast.success('Booking confirmed successfully!');

          // Wait a moment for the success message to show, then redirect
          setTimeout(() => {
            setIsOpen(false); // Close chat
            navigate(`/booking/success/${response.data.booking._id || response.data.booking.id}`);
          }, 1500);
        }

        // Handle login required
        if (response.data.requiresLogin) {
          toast.warning('Please log in to complete your booking');
        }

        // Add assistant message
        const assistantMessage = {
          id: Date.now() + 1,
          role: 'assistant',
          content: response.data.message,
          timestamp: new Date(),
          hotels: response.data.hotels || null,
          booking: response.data.booking || null,
          action: response.data.action,
          requiresLogin: response.data.requiresLogin,
        };

        setMessages(prev => [...prev, assistantMessage]);

        // If voice mode is enabled, speak the response
        if (isVoiceMode && response.data.message) {
          await speakText(response.data.message);
        }

        return response.data;
      } else {
        throw new Error(response.data.error || 'Failed to send message');
      }
    } catch (err) {
      console.error('Failed to send message:', err);
      setError(err.message || 'Failed to send message');

      // Dismiss loading toast on error
      if (loadingToastId) {
        toast.dismiss(loadingToastId);
      }
      toast.error('Something went wrong. Please try again.');

      // Add error message
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'assistant',
        content: "I'm sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
        isError: true,
      }]);

      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, sessionId, isVoiceMode, toast, navigate]);

  // Text to speech
  const speakText = useCallback(async (text) => {
    try {
      setIsSpeaking(true);

      const response = await axiosInstance.post('/chat/tts', { text });

      if (response.data.success && response.data.audio) {
        // Convert base64 to audio and play
        const audioData = `data:audio/mpeg;base64,${response.data.audio}`;
        const audio = new Audio(audioData);

        audio.onended = () => setIsSpeaking(false);
        audio.onerror = () => setIsSpeaking(false);

        await audio.play();
      } else {
        setIsSpeaking(false);
      }
    } catch (err) {
      console.error('TTS Error:', err);
      setIsSpeaking(false);
    }
  }, []);

  // Toggle voice mode
  const toggleVoiceMode = useCallback(() => {
    setIsVoiceMode(prev => !prev);
  }, []);

  // Clear chat
  const clearChat = useCallback(() => {
    setMessages([]);
    setSessionId(null);
    setConversationId(null);
    setConversationState({});
    setItemsInLocalStorage('chatSessionId', null);
  }, []);

  // Load chat history
  const loadHistory = useCallback(async () => {
    try {
      const response = await axiosInstance.get('/chat/history');
      if (response.data.success && response.data.conversations.length > 0) {
        const latestConversation = response.data.conversations[0];
        setMessages(latestConversation.messages.map((msg, i) => ({
          id: msg._id || i,
          role: msg.role,
          content: msg.content,
          timestamp: new Date(msg.timestamp),
          metadata: msg.metadata,
        })));
        setConversationState(latestConversation.state || {});
      }
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  }, []);

  const value = {
    // Chat state
    isOpen,
    isLoading,
    messages,
    sessionId,
    conversationId,
    conversationState,
    error,

    // Voice state
    isVoiceMode,
    isListening,
    isSpeaking,
    setIsListening,

    // Search sync state
    searchResults,
    lastSearchQuery,
    clearSearchResults: () => {
      setSearchResults([]);
      setLastSearchQuery(null);
    },

    // Actions
    openChat,
    closeChat,
    toggleChat,
    sendMessage,
    speakText,
    toggleVoiceMode,
    clearChat,
    loadHistory,
    initializeChat,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

export default ChatProvider;
