import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero section" aria-labelledby="hero-heading">
      <div className="hero__inner container">
        {/* Left: Content */}
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="hero__badge">
            <Sparkles size={14} />
            Technical Excellence
          </span>

          <h1 id="hero-heading" className="hero__heading">
            Empowering <span className="hero__heading-accent">FOSSEE</span> Learning
          </h1>

          <p className="hero__description">
            Discover, propose, and book workshops across India's leading open-source 
            education initiative. Build skills that matter with hands-on technical training.
          </p>

          <div className="hero__actions">
            <Link to="/propose" className="btn btn--primary btn--lg">
              Propose Workshop
              <ArrowRight size={16} />
            </Link>
            <a href="#stats" className="btn btn--secondary btn--lg">
              <BarChart3 size={16} />
              View Stats
            </a>
          </div>
        </motion.div>

        {/* Right: Visual element */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="hero__glass-card">
            <div className="hero__glass-card-header">
              <div className="hero__glass-dot hero__glass-dot--green" />
              <span>Live Statistics</span>
            </div>
            <div className="hero__glass-stat">
              <span className="hero__glass-stat-value">94%</span>
              <span className="hero__glass-stat-label">Success Rate</span>
            </div>
            <div className="hero__glass-bar-row">
              <div className="hero__glass-bar" style={{ '--bar-w': '94%', '--bar-color': '#22C55E' }} />
            </div>
            <div className="hero__glass-bar-row">
              <div className="hero__glass-bar" style={{ '--bar-w': '78%', '--bar-color': '#3B82F6' }} />
            </div>
            <div className="hero__glass-bar-row">
              <div className="hero__glass-bar" style={{ '--bar-w': '62%', '--bar-color': '#8B5CF6' }} />
            </div>
            <div className="hero__glass-meta">
              <span>1,240 workshops completed</span>
              <span className="hero__glass-meta-badge">+12%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
