/**
 * ChatToggle
 * Floating button to open/close the chat widget
 */

import './ChatWidget.css';

const ChatToggle = ({ isOpen, onClick }) => {
  return (
    <button
      className={`chat-toggle ${isOpen ? 'chat-toggle--open' : ''}`}
      onClick={onClick}
      aria-label={isOpen ? 'Close chat' : 'Open chat assistant'}
    >
      {isOpen ? (
        // Close icon
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      ) : (
        // Chat icon with sparkle (AI indicator)
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <circle cx="9" cy="10" r="1" fill="currentColor" />
          <circle cx="12" cy="10" r="1" fill="currentColor" />
          <circle cx="15" cy="10" r="1" fill="currentColor" />
        </svg>
      )}

      {/* Notification badge */}
      {!isOpen && (
        <span className="chat-toggle__badge">
          <span className="chat-toggle__badge-dot" />
        </span>
      )}
    </button>
  );
};

export default ChatToggle;
