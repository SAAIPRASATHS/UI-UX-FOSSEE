import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { apiService } from '../services/api';
import WorkshopCard from '../components/WorkshopCard';
import { Users, CheckCircle, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [stats, setStats] = useState(null);
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    apiService.getStats().then(setStats);
    apiService.getWorkshops().then((data) => setFeatured(data.slice(0, 3)));
  }, []);

  const statCards = [
    { label: 'Total Workshops', value: stats?.total || '—', icon: <Users size={20} />, color: '#3B82F6' },
    { label: 'Accepted', value: stats?.accepted || '—', icon: <CheckCircle size={20} />, color: '#10B981' },
    { label: 'Pending', value: stats?.pending || '—', icon: <Clock size={20} />, color: '#F59E0B' },
    { label: 'Success Rate', value: stats?.successRate || '—', icon: <TrendingUp size={20} />, color: '#06B6D4' },
  ];

  return (
    <div className="home animate-fade-in" id="home-page">
      {/* Hero */}
      <section className="home-hero section" id="home-hero">
        <div className="container home-hero-grid">
          <motion.div
            className="home-hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="home-hero-label">Empowering Education through Workshops</span>
            <h1 className="home-hero-heading">
              Book Your Next{' '}
              <span className="home-hero-heading-accent">FOSSEE</span>{' '}
              Technical Workshop
            </h1>
            <p className="home-hero-desc">
              Organize or join hands-on workshops on Python, Scilab, eSim, and more.
              Bridging the gap between theory and industry-grade implementation.
            </p>
            <div className="home-hero-actions">
              <Link to="/propose" className="btn btn--primary btn--lg" id="home-cta-propose">
                Propose Workshop
                <ArrowRight size={18} />
              </Link>
              <Link to="/dashboard" className="btn btn--secondary btn--lg" id="home-cta-stats">
                View Statistics
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="home-hero-visual hide-mobile"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="home-hero-glow" />
            <div className="home-hero-preview glass">
              <div className="home-hero-preview-item">
                <div className="home-hero-preview-icon">🐍</div>
                <div>
                  <div className="home-hero-preview-title">Next Python Workshop</div>
                  <div className="home-hero-preview-sub">In 3 days • IIT Bombay</div>
                </div>
              </div>
              <div className="home-hero-preview-item">
                <div className="home-hero-preview-icon">🔬</div>
                <div>
                  <div className="home-hero-preview-title">Scilab Scripting 101</div>
                  <div className="home-hero-preview-sub">In 7 days • COEP Pune</div>
                </div>
              </div>
              <div className="home-hero-preview-item">
                <div className="home-hero-preview-icon">⚡</div>
                <div>
                  <div className="home-hero-preview-title">eSim Advanced</div>
                  <div className="home-hero-preview-sub">In 12 days • VNIT Nagpur</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section" id="home-stats">
        <div className="container">
          <div className="home-stats-grid">
            {statCards.map((card, idx) => (
              <motion.div
                key={card.label}
                className="home-stat-card card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * idx }}
              >
                <div
                  className="home-stat-card-icon"
                  style={{ backgroundColor: `${card.color}18`, color: card.color }}
                >
                  {card.icon}
                </div>
                <div className="home-stat-card-value">{card.value}</div>
                <div className="home-stat-card-label">{card.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Workshops */}
      <section className="section" id="home-workshops">
        <div className="container">
          <div className="home-workshops-header">
            <div>
              <h2 className="home-workshops-title">Popular Workshops</h2>
              <p className="home-workshops-subtitle">
                Join the most sought-after technical sessions
              </p>
            </div>
            <Link to="/dashboard" className="home-workshops-viewall" id="view-all-link">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="home-workshops-grid">
            {featured.map((workshop) => (
              <WorkshopCard key={workshop.id} workshop={workshop} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
