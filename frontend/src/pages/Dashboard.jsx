import { useState, useEffect } from 'react';
import { LayoutGrid, CheckCircle2, Clock, XCircle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import StatCard from '../components/StatCard';
import WorkshopCard from '../components/WorkshopCard';
import { StatsSkeleton, WorkshopsSkeleton, ErrorState, EmptyState } from '../components/Loader';
import './Dashboard.css';

const MOCK_STATS = [
  { icon: LayoutGrid, title: 'Total Workshops', value: '1,240', subtext: 'Live across India', color: '#3B82F6' },
  { icon: CheckCircle2, title: 'Approved', value: '856', subtext: '+12% from last month', color: '#10B981' },
  { icon: Clock, title: 'Pending Review', value: '42', subtext: 'Average 24h response', color: '#F59E0B' },
  { icon: XCircle, title: 'Rejected', value: '14', subtext: 'Doesn’t meet criteria', color: '#EF4444' },
];

const MOCK_WORKSHOPS = [
  {
    id: '1',
    title: 'Advanced React Patterns & Performance',
    date: 'Oct 24, 2026',
    status: 'accepted',
    seatsRemaining: 12,
    description: 'Master higher-order components, render props, and the latest optimization techniques for modern React applications.'
  },
  {
    id: '2',
    title: 'Python for Data Science & ML',
    date: 'Nov 02, 2026',
    status: 'pending',
    seatsRemaining: 45,
    description: 'A comprehensive guide to using NumPy, Pandas, and Scikit-learn for real-world data analysis.'
  },
  {
    id: '3',
    title: 'Introduction to Scilab for Engineers',
    date: 'Nov 15, 2026',
    status: 'accepted',
    seatsRemaining: 8,
    description: 'Learn numerical computing and algorithm development using Scilab, an open-source alternative to MATLAB.'
  },
  {
    id: '4',
    title: 'Web Security Best Practices',
    date: 'Oct 30, 2026',
    status: 'rejected',
    seatsRemaining: 0,
    description: 'Understanding OWASP Top 10 and how to secure your web applications from common vulnerabilities.'
  },
  {
    id: '5',
    title: 'Cloud Native Deployment with Docker',
    date: 'Dec 05, 2026',
    status: 'pending',
    seatsRemaining: 20,
    description: 'Build, ship, and run distributed applications with Docker and container orchestration logic.'
  },
  {
    id: '6',
    title: 'Functional Programming in JavaScript',
    date: 'Jan 12, 2027',
    status: 'accepted',
    seatsRemaining: 15,
    description: 'Level up your JS skills with immutability, pure functions, and monads.'
  }
];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [workshops, setWorkshops] = useState([]);

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      setWorkshops(MOCK_WORKSHOPS);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleRetry = () => {
    setLoading(true);
    setError(false);
    setTimeout(() => {
      setWorkshops(MOCK_WORKSHOPS);
      setLoading(false);
    }, 800);
  };

  return (
    <main className="dashboard">
      {/* Decorative Background Elements */}
      <div className="blur-circle blur-circle--1" />
      <div className="blur-circle blur-circle--2" />

      <Hero />

      <section id="stats" className="section section--bg-alt">
        <div className="container">
          <header className="section-header">
            <h2 className="section-title">Key Performance Stats</h2>
            <p className="section-desc">Real-time overview of workshop distribution and approval metrics across the FOSSEE network.</p>
          </header>
          
          {loading ? (
            <StatsSkeleton />
          ) : (
            <div className="stats-grid">
              {MOCK_STATS.map((stat, i) => (
                <StatCard key={i} {...stat} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-header">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <h2 className="section-title">Latest Workshops</h2>
                <p className="section-desc">Browse upcoming technical sessions and secure your spot in India's leading open-source workshops.</p>
              </div>
              {!loading && !error && workshops.length > 0 && (
                <span className="count-badge">Displaying {workshops.length} workshops</span>
              )}
            </div>
          </header>

          {loading ? (
            <WorkshopsSkeleton />
          ) : error ? (
            <ErrorState onRetry={handleRetry} />
          ) : workshops.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="workshops-grid">
              {workshops.map((workshop, i) => (
                <WorkshopCard key={workshop.id} workshop={workshop} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mobile Sticky Action Bar */}
      <div className="mobile-action-bar">
        <div className="container mobile-action-bar__inner">
          <div className="mobile-action-bar__info">
            <span className="mobile-action-bar__label">Level up your skills</span>
            <span className="mobile-action-bar__value" style={{ color: 'var(--color-primary)' }}>Book a workshop today</span>
          </div>
          <button className="btn btn--primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Zap size={18} />
            Explore Now
          </button>
        </div>
      </div>
    </main>
  );
}
