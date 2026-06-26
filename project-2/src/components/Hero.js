import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const floatingWords = ['Design', 'Develop', 'Deploy', 'Grow'];

function Hero() {
  const heroRef = useRef(null);
  const navigate = useNavigate();
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 18;
      heroRef.current.style.setProperty('--mx', `${x}px`);
      heroRef.current.style.setProperty('--my', `${y}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Cycling word animation
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % floatingWords.length);
        setVisible(true);
      }, 350);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Animated orbs */}
      <div className="hero-bg-orb"></div>
      <div className="hero-bg-orb orb-2"></div>
      <div className="hero-bg-orb orb-3"></div>

      {/* Floating grid overlay */}
      <div className="hero-grid"></div>

      <div className="hero-content">
        <span className="hero-badge">
          <span className="badge-dot"></span>
          #1 Platform of 2026
        </span>

        <h1>
          We{' '}
          <span
            className={`cycle-word gradient-text ${visible ? 'word-in' : 'word-out'}`}
          >
            {floatingWords[wordIndex]}
          </span>
          <br />
          Your <span className="gradient-text">Dream Business</span>
        </h1>

        <p className="hero-sub">
          Stunning websites, powerful apps, and growth strategies
          that take your business to the next level.
        </p>

        <div className="hero-btns">
          <button className="cta-btn" onClick={() => navigate('/contact')}>
            Start a Project <span className="btn-arrow">→</span>
          </button>
          <button className="cta-btn outline" onClick={() => navigate('/seller')}>
            View Our Work
          </button>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Clients</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">1.2k+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">98%</span>
            <span className="stat-label">Satisfaction</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-dot"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;