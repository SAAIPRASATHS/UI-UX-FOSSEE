import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import ProposeWorkshop from './pages/ProposeWorkshop';
import WorkshopDetails from './pages/WorkshopDetails';
import './App.css';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Router>
      <div className="app">
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/propose" element={<ProposeWorkshop />} />
            <Route path="/workshop/:id" element={<WorkshopDetails />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <footer className="app-footer">
          <div className="container app-footer-inner">
            <div className="app-footer-brand">
              <span className="app-footer-logo">
                <span className="app-footer-logo-accent">F</span>OSSEE Workshops
              </span>
              <p className="app-footer-tagline">Empowering education through open source technical sessions.</p>
            </div>
            <div className="app-footer-links">
              <span className="app-footer-link">Privacy Policy</span>
              <span className="app-footer-link">Terms of Service</span>
              <span className="app-footer-link">Contact Us</span>
            </div>
            <p className="app-footer-copy">© 2026 FOSSEE, IIT Bombay. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
