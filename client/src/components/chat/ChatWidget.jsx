/**
 * ChatWidget
 * Floating chat widget that appears on all pages
 */

import { useState, useRef, useEffect } from 'react';
import { useChatContext } from '../../providers/ChatProvider';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import ChatToggle from './ChatToggle';
import './ChatWidget.css';

const ChatWidget = () => {
  const {
    isOpen,
    isLoading,
    messages,
    isVoiceMode,
    isListening,
    isSpeaking,
    toggleChat,
    sendMessage,
    toggleVoiceMode,
    setIsListening,
  } = useChatContext();

  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Handle sending message
  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const message = inputValue.trim();
    setInputValue('');

    try {
      await sendMessage(message);
    } catch (err) {
      console.error('Failed to send:', err);
    }
  };

  // Handle voice result
  const handleVoiceResult = async (transcript) => {
    if (transcript.trim()) {
      try {
        await sendMessage(transcript);
      } catch (err) {
        console.error('Failed to send voice message:', err);
      }
    }
  };

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating toggle button */}
      <ChatToggle isOpen={isOpen} onClick={toggleChat} />

      {/* Chat window */}
      <div className={`chat-widget ${isOpen ? 'chat-widget--open' : ''}`}>
        <ChatHeader
          onClose={toggleChat}
          isVoiceMode={isVoiceMode}
          onToggleVoice={toggleVoiceMode}
          isSpeaking={isSpeaking}
        />

        <ChatMessages
          messages={messages}
          isLoading={isLoading}
          messagesEndRef={messagesEndRef}
        />

        <ChatInput
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onSend={handleSend}
          onKeyPress={handleKeyPress}
          isLoading={isLoading}
          isVoiceMode={isVoiceMode}
          isListening={isListening}
          setIsListening={setIsListening}
          onVoiceResult={handleVoiceResult}
        />
      </div>
    </>
  );
};

export default ChatWidget;
