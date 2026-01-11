/**
 * HotelResultCard
 * Card component to display hotel search results in chat
 */

import { Link } from 'react-router-dom';
import './ChatWidget.css';

const HotelResultCard = ({ hotel, index }) => {
  return (
    <div className="chat-hotel-card">
      <div className="chat-hotel-card__number">{index}</div>

      <div className="chat-hotel-card__image">
        {hotel.photo ? (
          <img src={hotel.photo} alt={hotel.title} />
        ) : (
          <div className="chat-hotel-card__placeholder">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
        )}
      </div>

      <div className="chat-hotel-card__info">
        <h4 className="chat-hotel-card__title">{hotel.title}</h4>

        <div className="chat-hotel-card__location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{hotel.address}</span>
        </div>

        <div className="chat-hotel-card__details">
          <span className="chat-hotel-card__guests">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Up to {hotel.maxGuests} guests
          </span>

          {hotel.perks && hotel.perks.length > 0 && (
            <div className="chat-hotel-card__perks">
              {hotel.perks.slice(0, 3).map((perk, i) => (
                <span key={i} className="chat-hotel-card__perk">{perk}</span>
              ))}
              {hotel.perks.length > 3 && (
                <span className="chat-hotel-card__perk">+{hotel.perks.length - 3}</span>
              )}
            </div>
          )}
        </div>

        <div className="chat-hotel-card__pricing">
          <div className="chat-hotel-card__price">
            <span className="chat-hotel-card__price-amount">
              ₹{hotel.price?.toLocaleString()}
            </span>
            <span className="chat-hotel-card__price-unit">/night</span>
          </div>

          {hotel.pricing && (
            <div className="chat-hotel-card__total">
              <span>{hotel.pricing.nights} nights: </span>
              <strong>₹{hotel.pricing.totalPrice?.toLocaleString()}</strong>
            </div>
          )}
        </div>

        <Link
          to={`/place/${hotel.id}`}
          className="chat-hotel-card__view-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default HotelResultCard;
