import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { apiService } from '../services/api';
import { Send, Calendar, MapPin, BookOpen, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ProposeWorkshop.css';

const ProposeWorkshop = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    institute: '',
    description: '',
    tnc: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await apiService.proposeWorkshop(formData);
    setLoading(false);
    if (res.success) {
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    }
  };

  if (success) {
    return (
      <div className="propose-success animate-fade-in" id="propose-success">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="propose-success-icon"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h1 className="propose-success-title">Workshop Proposed!</h1>
        <p className="propose-success-text">
          Your proposal has been sent to the instructors. You will be notified once it is reviewed.
        </p>
        <p className="propose-success-redirect">Redirecting to dashboard...</p>
      </div>
    );
  }

  return (
    <div className="propose section animate-fade-in" id="propose-page">
      <div className="container propose-container">
        <div className="propose-header">
          <h1 className="propose-title">Propose a Workshop</h1>
          <p className="propose-subtitle">
            Fill out the details below to request a technical session at your institution.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="propose-form" id="propose-form">
          <div className="propose-form-grid">
            {/* Left Column */}
            <div className="propose-form-col">
              <div className="propose-field">
                <label className="propose-label" htmlFor="title">
                  <BookOpen size={15} />
                  Workshop Type
                </label>
                <select
                  name="title"
                  id="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="propose-input"
                >
                  <option value="">Select a workshop type</option>
                  <option value="Python">Python for Engineers</option>
                  <option value="Scilab">Scilab Scientific Computing</option>
                  <option value="eSim">eSim Circuit Simulation</option>
                  <option value="OpenModelica">OpenModelica System Modeling</option>
                </select>
              </div>

              <div className="propose-field">
                <label className="propose-label" htmlFor="date">
                  <Calendar size={15} />
                  Proposed Date
                </label>
                <input
                  type="date"
                  name="date"
                  id="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.date}
                  onChange={handleChange}
                  className="propose-input"
                />
              </div>

              <div className="propose-field">
                <label className="propose-label" htmlFor="institute">
                  <MapPin size={15} />
                  Institution Name
                </label>
                <input
                  type="text"
                  name="institute"
                  id="institute"
                  placeholder="e.g. IIT Bombay"
                  required
                  value={formData.institute}
                  onChange={handleChange}
                  className="propose-input"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="propose-form-col">
              <div className="propose-field propose-field--grow">
                <label className="propose-label" htmlFor="description">
                  Additional Details
                </label>
                <textarea
                  name="description"
                  id="description"
                  placeholder="Share details about the expected audience, venue capacity, etc."
                  value={formData.description}
                  onChange={handleChange}
                  className="propose-input propose-textarea"
                />
              </div>

              <div className="propose-tnc glass">
                <input
                  type="checkbox"
                  id="tnc"
                  name="tnc"
                  required
                  checked={formData.tnc}
                  onChange={handleChange}
                  className="propose-checkbox"
                />
                <label htmlFor="tnc" className="propose-tnc-text">
                  I agree to the{' '}
                  <span className="propose-tnc-link">Terms & Conditions</span>{' '}
                  for organizing a FOSSEE workshop. I understand that the instructor's
                  availability is subject to confirmation.
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn--primary propose-submit"
            id="submit-proposal"
          >
            {loading ? (
              <span className="propose-spinner" />
            ) : (
              <>
                Proceed to Propose <Send size={18} />
              </>
            )}
          </button>
        </form>

        {/* Notice */}
        <div className="propose-notice" id="propose-notice">
          <div className="propose-notice-header">
            <AlertCircle size={18} />
            Important Note
          </div>
          <p className="propose-notice-text">
            Proposals should ideally be submitted at least 15 days prior to the proposed date
            to ensure instructor availability and logistics coordination.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProposeWorkshop;
