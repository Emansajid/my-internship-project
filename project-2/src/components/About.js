import React from 'react';
import { useNavigate } from 'react-router-dom';

const team = [
  { initials: 'AK', name: 'Alex Khan', role: 'CEO & Lead Developer', color: '#7c3aed' },
  { initials: 'SR', name: 'Sara Raza', role: 'UI/UX Designer', color: '#e94560' },
  { initials: 'OA', name: 'Omar Ali', role: 'Mobile Developer', color: '#f5a623' },
  { initials: 'PM', name: 'Priya Mehta', role: 'SEO Strategist', color: '#16c79a' },
];

const values = [
  { icon: '🚀', title: 'Innovation', desc: 'We push boundaries and embrace new technologies to deliver cutting-edge solutions.' },
  { icon: '🤝', title: 'Trust', desc: 'Transparent communication and honest timelines — always.' },
  { icon: '⚡', title: 'Speed', desc: 'Fast delivery without compromising quality. Your deadlines are sacred.' },
  { icon: '💎', title: 'Quality', desc: 'Every pixel, every line of code is crafted with obsessive attention to detail.' },
];

function About() {
  const navigate = useNavigate();

  return (
    <div className="page about-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>

      {/* Hero */}
      <div className="about-hero">
        <span className="section-badge">About Us</span>
        <h1>We Build <span className="gradient-text">Digital Dreams</span></h1>
        <p className="about-subtitle">
          A passionate team of developers, designers, and strategists on a mission
          to help businesses grow through exceptional digital experiences.
        </p>
      </div>

      {/* Stats */}
      <div className="stats-bar" style={{ marginBottom: '3rem' }}>
        {[
          { value: '5+', label: 'Years Active' },
          { value: '500+', label: 'Clients Served' },
          { value: '1.2k+', label: 'Projects Done' },
          { value: '20+', label: 'Countries' },
        ].map((s, i) => (
          <div className="stat-item" key={i}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="about-mission">
        <div className="mission-icon">🎯</div>
        <div>
          <h2>Our Mission</h2>
          <p>
            To democratize access to world-class digital solutions — making powerful,
            beautiful, and scalable products available to businesses of every size,
            from startups to enterprises.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="profile-section">
        <h2 className="section-title">Our Values</h2>
        <div className="values-grid">
          {values.map((v, i) => (
            <div className="value-card" key={i}>
              <span className="value-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="profile-section">
        <h2 className="section-title">Meet the Team</h2>
        <div className="team-grid">
          {team.map((m, i) => (
            <div className="team-card" key={i}>
              <div className="team-avatar" style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}99)` }}>
                {m.initials}
              </div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="about-cta">
        <h2>Ready to Work Together?</h2>
        <p>Let's turn your idea into reality.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="cta-btn" onClick={() => navigate('/contact')}>Get in Touch →</button>
          <button className="cta-btn outline" onClick={() => navigate('/seller')}>View Our Work</button>
        </div>
      </div>
    </div>
  );
}

export default About;