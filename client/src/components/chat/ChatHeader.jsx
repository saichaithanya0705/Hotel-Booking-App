/**
 * ChatHeader
 * Header component for the chat widget
 */

import './ChatWidget.css';

const ChatHeader = ({ onClose, isVoiceMode, onToggleVoice, isSpeaking }) => {
  return (
    <div className="chat-header">
      <div className="chat-header__info">
        <div className="chat-header__avatar">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
            <path d="M21.17 8H12V2.83A10 10 0 0 1 21.17 8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
        <div className="chat-header__text">
          <h3 className="chat-header__title">Booking Assistant</h3>
          <span className="chat-header__status">
            {isSpeaking ? (
              <>
                <span className="chat-header__status-dot chat-header__status-dot--speaking" />
                Speaking...
              </>
            ) : (
              <>
                <span className="chat-header__status-dot" />
                Online
              </>
            )}
          </span>
        </div>
      </div>

      <div className="chat-header__actions">
        {/* Voice mode toggle */}
        <button
          className={`chat-header__btn ${isVoiceMode ? 'chat-header__btn--active' : ''}`}
          onClick={onToggleVoice}
          title={isVoiceMode ? 'Disable voice mode' : 'Enable voice mode'}
        >
          {isVoiceMode ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
            </svg>
          )}
        </button>

        {/* Close button */}
        <button className="chat-header__btn chat-header__btn--close" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
