import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './BookingSuccessPage.css';

const BookingSuccessPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const confettiRef = useRef(null);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await axios.get(`/bookings/${id}`);
        if (response.data) {
          setBooking(response.data);
        }
      } catch (err) {
        setError('Unable to load booking details');
        console.error('Error fetching booking:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBooking();
    }
  }, [id]);

  // Confetti animation
  useEffect(() => {
    if (!loading && booking && confettiRef.current) {
      createConfetti();
    }
  }, [loading, booking]);

  const createConfetti = () => {
    const container = confettiRef.current;
    if (!container) return;

    const colors = ['#1f3a34', '#22c55e', '#4ade80', '#fbbf24', '#f472b6', '#a78bfa'];
    const confettiCount = 150;

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';
      confetti.style.setProperty('--x', `${Math.random() * 100}vw`);
      confetti.style.setProperty('--delay', `${Math.random() * 3}s`);
      confetti.style.setProperty('--duration', `${3 + Math.random() * 2}s`);
      confetti.style.setProperty('--rotation', `${Math.random() * 360}deg`);
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.width = `${5 + Math.random() * 10}px`;
      confetti.style.height = `${5 + Math.random() * 10}px`;
      container.appendChild(confetti);
    }

    // Cleanup after animation
    setTimeout(() => {
      if (container) {
        container.innerHTML = '';
      }
    }, 6000);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const calculateNights = (checkIn, checkOut) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="booking-success-page">
        <div className="booking-success-loading">
          <div className="loading-spinner"></div>
          <p>Loading your booking...</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="booking-success-page">
        <div className="booking-success-error">
          <div className="error-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
          <h2>Booking Not Found</h2>
          <p>{error || 'We could not find this booking.'}</p>
          <Link to="/account/bookings" className="btn-primary">
            View My Bookings
          </Link>
        </div>
      </div>
    );
  }

  const nights = calculateNights(booking.checkIn, booking.checkOut);
  const hotel = booking.place;

  return (
    <div className="booking-success-page">
      {/* Confetti container */}
      <div ref={confettiRef} className="confetti-container"></div>

      {/* Success header */}
      <div className="success-header">
        <div className="success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="22 4 12 14.01 9 11.01" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1>Booking Confirmed!</h1>
        <p>Your reservation has been successfully completed</p>
      </div>

      {/* Booking details card */}
      <div className="booking-card">
        <div className="booking-card-header">
          <div className="booking-ref">
            <span className="ref-label">Booking Reference</span>
            <span className="ref-id">{booking._id}</span>
          </div>
          <div className="booking-status">
            <span className="status-badge status-confirmed">Confirmed</span>
          </div>
        </div>

        {/* Hotel info */}
        <div className="hotel-section">
          <div className="hotel-image">
            {hotel?.photos?.[0] ? (
              <img src={hotel.photos[0]} alt={hotel.title} />
            ) : (
              <div className="hotel-placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
                </svg>
              </div>
            )}
          </div>
          <div className="hotel-info">
            <h2>{hotel?.title || 'Hotel'}</h2>
            <div className="hotel-address">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{hotel?.address || 'Address not available'}</span>
            </div>
          </div>
        </div>

        {/* Booking details grid */}
        <div className="details-grid">
          <div className="detail-item">
            <div className="detail-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className="detail-content">
              <span className="detail-label">Check-in</span>
              <span className="detail-value">{formatDate(booking.checkIn)}</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className="detail-content">
              <span className="detail-label">Check-out</span>
              <span className="detail-value">{formatDate(booking.checkOut)}</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="detail-content">
              <span className="detail-label">Guests</span>
              <span className="detail-value">{booking.numberOfGuests} guest{booking.numberOfGuests > 1 ? 's' : ''}</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className="detail-content">
              <span className="detail-label">Duration</span>
              <span className="detail-value">{nights} night{nights > 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>

        {/* Guest details */}
        {(booking.name || booking.phone) && (
          <div className="guest-section">
            <h3>Guest Information</h3>
            <div className="guest-details">
              {booking.name && (
                <div className="guest-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span>{booking.name}</span>
                </div>
              )}
              {booking.phone && (
                <div className="guest-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>{booking.phone}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Price summary */}
        <div className="price-section">
          <h3>Price Summary</h3>
          <div className="price-breakdown">
            <div className="price-row">
              <span>₹{hotel?.price?.toLocaleString() || booking.price / nights} × {nights} night{nights > 1 ? 's' : ''}</span>
              <span>₹{booking.price?.toLocaleString()}</span>
            </div>
            <div className="price-row price-total">
              <span>Total</span>
              <span>₹{booking.price?.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="action-buttons">
        <button onClick={handlePrint} className="btn-secondary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Print Receipt
        </button>
        <Link to="/account/bookings" className="btn-secondary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          My Bookings
        </Link>
        <Link to="/" className="btn-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          Book Another Hotel
        </Link>
      </div>
    </div>
  );
};

export default BookingSuccessPage;
