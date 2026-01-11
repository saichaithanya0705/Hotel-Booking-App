/**
 * ChatInput
 * Input component with text field and voice button
 */

import { useEffect, useCallback } from 'react';
import useSpeech from '../../hooks/useSpeech';
import './ChatWidget.css';

const ChatInput = ({
  value,
  onChange,
  onSend,
  onKeyPress,
  isLoading,
  isVoiceMode,
  isListening,
  setIsListening,
  onVoiceResult,
}) => {
  // Speech recognition hook
  const {
    isListening: speechListening,
    isSupported: isSpeechSupported,
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeech({
    onResult: (result) => {
      if (result && onVoiceResult) {
        onVoiceResult(result);
        resetTranscript();
      }
    },
    onError: (error) => {
      console.error('Speech error:', error);
      setIsListening(false);
    },
  });

  // Sync listening state
  useEffect(() => {
    setIsListening(speechListening);
  }, [speechListening, setIsListening]);

  // Handle voice button click
  const handleVoiceClick = useCallback(() => {
    if (speechListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [speechListening, startListening, stopListening]);

  return (
    <div className="chat-input">
      {/* Listening indicator */}
      {isListening && (
        <div className="chat-input__listening">
          <div className="chat-input__listening-waves">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span className="chat-input__listening-text">
            {interimTranscript || 'Listening...'}
          </span>
        </div>
      )}

      <div className="chat-input__container">
        {/* Text input */}
        <input
          type="text"
          className="chat-input__field"
          placeholder={isListening ? 'Listening...' : 'Type your message...'}
          value={isListening ? interimTranscript : value}
          onChange={onChange}
          onKeyPress={onKeyPress}
          disabled={isLoading || isListening}
        />

        {/* Voice/Mic button - always visible if supported */}
        {isSpeechSupported && (
          <button
            className={`chat-input__voice-btn ${isListening ? 'chat-input__voice-btn--active' : ''}`}
            onClick={handleVoiceClick}
            disabled={isLoading}
            title={isListening ? 'Stop listening' : 'Start voice input'}
          >
            {isListening ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              </svg>
            )}
          </button>
        )}

        {/* Send button */}
        <button
          className="chat-input__send-btn"
          onClick={onSend}
          disabled={isLoading || !value.trim() || isListening}
        >
          {isLoading ? (
            <svg
              className="chat-input__spinner"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
              <path d="M12 2a10 10 0 0 1 10 10" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          )}
        </button>
      </div>

      {/* Listening hint when actively listening */}
      {isListening && (
        <div className="chat-input__hint">
          Speak now... Click the stop button when done
        </div>
      )}
    </div>
  );
};

export default ChatInput;
