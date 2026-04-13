import { useState } from 'react';
import { Calendar, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import './WorkshopCard.css';

const STATUS_MAP = {
  accepted: { label: 'Accepted', className: 'badge--success' },
  pending:  { label: 'Pending',  className: 'badge--warning' },
  rejected: { label: 'Rejected', className: 'badge--danger' },
};

export default function WorkshopCard({ workshop }) {
  const [booking, setBooking] = useState('idle'); // idle | loading | booked | error

  const status = STATUS_MAP[workshop.status] || STATUS_MAP.pending;

  const handleBook = async () => {
    setBooking('loading');
    // Simulate API call
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (Math.random() > 0.1) resolve();
          else reject(new Error('Network error'));
        }, 900);
      });
      setBooking('booked');
    } catch {
      setBooking('error');
      setTimeout(() => setBooking('idle'), 2500);
    }
  };

  return (
    <motion.article
      className="workshop-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      {/* Header */}
      <div className="workshop-card__header">
        <h3 className="workshop-card__title">{workshop.title}</h3>
        <span className={`badge ${status.className}`}>{status.label}</span>
      </div>

      {/* Meta */}
      <div className="workshop-card__meta">
        <span className="workshop-card__meta-item">
          <Calendar size={14} />
          {workshop.date}
        </span>
        <span className="workshop-card__meta-item">
          <Users size={14} />
          {workshop.seatsRemaining} seats left
        </span>
      </div>

      {/* Description */}
      {workshop.description && (
        <p className="workshop-card__desc">{workshop.description}</p>
      )}

      {/* Footer */}
      <div className="workshop-card__footer">
        <button
          className={`workshop-card__book-btn ${booking === 'booked' ? 'workshop-card__book-btn--booked' : ''} ${booking === 'error' ? 'workshop-card__book-btn--error' : ''}`}
          onClick={handleBook}
          disabled={booking === 'loading' || booking === 'booked' || workshop.status === 'rejected'}
        >
          {booking === 'idle' && (
            <>
              <Zap size={14} />
              Quick Book
            </>
          )}
          {booking === 'loading' && (
            <span className="workshop-card__spinner" />
          )}
          {booking === 'booked' && '✓ Booked'}
          {booking === 'error' && 'Retry'}
        </button>
      </div>
    </motion.article>
  );
}
