import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockWorkshops } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { Calendar, User, MapPin, MessageCircle, Send, ChevronLeft, Share2 } from 'lucide-react';
import './WorkshopDetails.css';

const WorkshopDetails = () => {
  const { id } = useParams();
  const [workshop, setWorkshop] = useState(null);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { id: 1, author: 'Admin', text: 'Please ensure the lab is ready by 9 AM.', date: '2026-04-05' },
    { id: 2, author: 'Dr. Ramesh', text: 'Software installation completed on all systems.', date: '2026-04-08' },
  ]);

  useEffect(() => {
    const found = mockWorkshops.find((w) => w.id === parseInt(id)) || mockWorkshops[0];
    setWorkshop(found);
  }, [id]);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        author: 'John Doe',
        text: comment,
        date: new Date().toISOString().split('T')[0],
      },
    ]);
    setComment('');
  };

  if (!workshop) {
    return (
      <div className="details-loading">
        <div className="skeleton" style={{ width: '100%', height: 400, borderRadius: 24 }} />
      </div>
    );
  }

  return (
    <div className="details section animate-fade-in" id="workshop-details-page">
      <div className="container details-container">
        <Link to="/dashboard" className="details-back" id="back-to-dashboard">
          <ChevronLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="details-grid">
          {/* Main Content */}
          <div className="details-main">
            {/* Workshop Info Card */}
            <div className="details-card glass" id="workshop-info-card">
              <div className="details-card-header">
                <div className="details-card-header-left">
                  <StatusBadge status={workshop.status_label} />
                  <h1 className="details-card-title">{workshop.workshop_type_name}</h1>
                </div>
                <button className="btn-icon" aria-label="Share" id="share-btn">
                  <Share2 size={18} />
                </button>
              </div>

              <p className="details-card-desc">
                {workshop.description ||
                  'Detailed syllabus and session information for this workshop. Topics include hands-on installations, advanced scripting, and case studies.'}
              </p>

              <div className="details-info-grid">
                <div className="details-info-item">
                  <div className="details-info-icon">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <div className="details-info-label">Date</div>
                    <div className="details-info-value">{workshop.date}</div>
                  </div>
                </div>
                <div className="details-info-item">
                  <div className="details-info-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="details-info-label">Institution</div>
                    <div className="details-info-value">{workshop.institute}</div>
                  </div>
                </div>
                <div className="details-info-item">
                  <div className="details-info-icon">
                    <User size={20} />
                  </div>
                  <div>
                    <div className="details-info-label">Coordinator</div>
                    <div className="details-info-value">{workshop.coordinator_name}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments Card */}
            <div className="details-card glass" id="comments-section">
              <div className="details-comments-header">
                <MessageCircle size={20} className="details-comments-icon" />
                <h2 className="details-comments-title">Discussion & Comments</h2>
              </div>

              <div className="details-comments-list">
                {comments.map((c) => (
                  <div key={c.id} className="details-comment">
                    <div className="details-comment-avatar">
                      {c.author.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="details-comment-body">
                      <div className="details-comment-meta">
                        <span className="details-comment-author">{c.author}</span>
                        <span className="details-comment-date">{c.date}</span>
                      </div>
                      <p className="details-comment-text">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddComment} className="details-comment-form" id="comment-form">
                <input
                  type="text"
                  placeholder="Ask a question or share an update..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="details-comment-input"
                  id="comment-input"
                />
                <button type="submit" className="details-comment-submit" id="submit-comment">
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="details-sidebar">
            <div className="details-sidebar-card glass" id="workshop-actions">
              <h3 className="details-sidebar-title">Workshop Actions</h3>
              <div className="details-sidebar-actions">
                <button className="btn btn--primary details-sidebar-btn" id="accept-btn">
                  Accept Proposal
                </button>
                <button className="btn btn--secondary details-sidebar-btn" id="reschedule-btn">
                  Reschedule
                </button>
                <button className="details-sidebar-btn details-sidebar-btn--danger" id="reject-btn">
                  Reject Proposal
                </button>
              </div>
              <p className="details-sidebar-note">
                By accepting this proposal, you commit to conducting the workshop on the specified
                date. Communication with the coordinator will be initiated automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkshopDetails;
