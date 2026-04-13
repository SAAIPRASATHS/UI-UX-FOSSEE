import { motion } from 'framer-motion';
import './StatCard.css';

export default function StatCard({ icon: Icon, title, value, subtext, color }) {
  return (
    <motion.div
      className="stat-card"
      whileHover={{ y: -4, boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="stat-card__icon" style={{ '--icon-color': color }}>
        <Icon size={20} />
      </div>
      <div className="stat-card__body">
        <span className="stat-card__title">{title}</span>
        <span className="stat-card__value">{value}</span>
        {subtext && <span className="stat-card__subtext">{subtext}</span>}
      </div>
    </motion.div>
  );
}
