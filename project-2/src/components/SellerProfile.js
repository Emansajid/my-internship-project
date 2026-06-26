import React from 'react';
import { useNavigate } from 'react-router-dom';

const sellerServices = [
  { id: 1, icon: '🎨', title: 'Web Design', price: 49, rating: 4.9, reviews: 128, color: '#e94560' },
  { id: 2, icon: '⚡', title: 'Development', price: 99, rating: 4.8, reviews: 94, color: '#0f3460' },
  { id: 3, icon: '📱', title: 'Mobile Apps', price: 149, rating: 5.0, reviews: 61, color: '#f5a623' },
  { id: 4, icon: '📈', title: 'SEO Optimization', price: 39, rating: 4.7, reviews: 203, color: '#16c79a' },
];

const stats = [
  { label: 'Orders Done', value: '486+' },
  { label: 'Avg Response', value: '1 hr' },
  { label: 'Repeat Clients', value: '72%' },
  { label: 'Member Since', value: '2021' },
];

function SellerProfile() {
  const navigate = useNavigate();

  return (
    <div className="page seller-profile-page">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>

      {/* Profile Hero */}
      <div className="profile-hero">
        <div className="profile-avatar-wrapper">
          <div className="profile-avatar">AK</div>
          <span className="online-badge">● Online</span>
        </div>
        <div className="profile-info">
          <div className="profile-name-row">
            <h1>Alex Khan</h1>
            <span className="verified-badge">✓ Verified</span>
          </div>
          <p className="profile-tagline">Full-Stack Developer & UI/UX Designer</p>
          <div className="profile-meta">
            <span>📍 Karachi, Pakistan</span>
            <span>🌐 English, Urdu</span>
            <span>⭐ 4.9 (486 reviews)</span>
          </div>
          <p className="profile-bio">
            I build digital experiences that convert — from pixel-perfect landing pages to
            production-ready React apps. 5+ years of client work across 20 countries.
          </p>
          <button className="cta-btn" onClick={() => navigate('/service/1')}>
            View My Services →
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar">
        {stats.map((s, i) => (
          <div className="stat-item" key={i}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="profile-section">
        <h2 className="section-title">Skills</h2>
        <div className="skills-list">
          {['React', 'Node.js', 'Figma', 'Flutter', 'TypeScript', 'AWS', 'Firebase', 'Tailwind'].map((sk, i) => (
            <span className="skill-tag" key={i}>{sk}</span>
          ))}
        </div>
      </div>

      {/* Services Offered */}
      <div className="profile-section">
        <h2 className="section-title">Services Offered</h2>
        <div className="seller-services-grid">
          {sellerServices.map((s) => (
            <div
              className="seller-service-card"
              key={s.id}
              style={{ '--accent': s.color }}
              onClick={() => navigate(`/service/${s.id}`)}
            >
              <div className="ss-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <div className="ss-rating">⭐ {s.rating} ({s.reviews})</div>
              <div className="ss-price">Starting at <strong>${s.price}</strong></div>
              <span className="ss-link">View Details →</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SellerProfile;