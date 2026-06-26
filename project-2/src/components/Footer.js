import React from 'react';
import { Link } from 'react-router-dom';
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col">
          <h3><span className="logo-icon">✦</span> MyBrand</h3>
          <p>Building digital experiences that matter. One pixel at a time.</p>
          <div className="social-links">
            <a href="#fb">FB</a>
            <a href="#tw">TW</a>
            <a href="#ig">IG</a>
            <a href="#li">LI</a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/#services">Services</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <Link to="/#services">Web Design</Link>
          <Link to="/#services">Development</Link>
          <Link to="/#services">SEO</Link>
          <Link to="/#services">Mobile Apps</Link>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>📧 eman@mybrand.com</p>
          <p>📞 +92 300 1234567</p>
          <p>📍 Lahore, Pakistan</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 MyBrand. All rights reserved. Made with ❤️</p>
      </div>
    </footer>
  );
}

export default Footer;