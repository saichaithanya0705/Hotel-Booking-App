/**
 * ChatMessages
 * Message list component displaying the conversation
 */

import ChatBubble from './ChatBubble';
import HotelResultCard from './HotelResultCard';
import './ChatWidget.css';

const ChatMessages = ({ messages, isLoading, messagesEndRef }) => {
  return (
    <div className="chat-messages">
      {messages.map((message, index) => (
        <div key={message.id || index}>
          <ChatBubble
            message={message}
            isUser={message.role === 'user'}
          />

          {/* Show hotel cards if message contains hotels */}
          {message.hotels && message.hotels.length > 0 && (
            <div className="chat-hotels">
              {message.hotels.map((hotel, hotelIndex) => (
                <HotelResultCard
                  key={hotel.id || hotelIndex}
                  hotel={hotel}
                  index={hotelIndex + 1}
                />
              ))}
            </div>
          )}

          {/* Show booking confirmation */}
          {message.booking && (
            <div className="chat-booking-confirm">
              <div className="chat-booking-confirm__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <p>Booking successful! Check your bookings page for details.</p>
            </div>
          )}

          {/* Show login required message */}
          {message.requiresLogin && (
            <div className="chat-login-prompt">
              <a href="/login" className="chat-login-prompt__btn">
                Log in to complete booking
              </a>
            </div>
          )}
        </div>
      ))}

      {/* Loading indicator */}
      {isLoading && (
        <div className="chat-bubble chat-bubble--assistant">
          <div className="chat-bubble__typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatMessages;
