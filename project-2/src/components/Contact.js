import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const services = ['Web Design', 'Development', 'Mobile Apps', 'SEO Optimization', 'Cyber Security', 'Cloud Solutions', 'Other'];

function Contact() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', service: '', budget: '', message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    else if (form.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';

    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email';

    if (!form.service) newErrors.service = 'Please select a service';

    if (!form.message.trim()) newErrors.message = 'Message is required';
    else if (form.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters';

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  if (submitted) {
    return (
      <div className="page contact-page">
        <div className="success-state">
          <div className="success-icon">✅</div>
          <h2>Message Sent!</h2>
          <p>Thanks <strong>{form.name}</strong>! We'll get back to you within 24 hours.</p>
          <button className="cta-btn" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page contact-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>

      {/* Header */}
      <div className="about-hero">
        <span className="section-badge">Contact Us</span>
        <h1>Let's <span className="gradient-text">Talk</span></h1>
        <p className="about-subtitle">
          Have a project in mind? Fill out the form and we'll get back to you within 24 hours.
        </p>
      </div>

      <div className="contact-layout">
        {/* Info Cards */}
        <div className="contact-info">
          {[
            { icon: '📧', label: 'Email', value: 'hello@mybrand.com' },
            { icon: '📞', label: 'Phone', value: '+92 300 1234567' },
            { icon: '📍', label: 'Location', value: 'Karachi, Pakistan' },
            { icon: '🕐', label: 'Response Time', value: 'Within 24 hours' },
          ].map((item, i) => (
            <div className="contact-info-card" key={i}>
              <span className="contact-info-icon">{item.icon}</span>
              <div>
                <p className="contact-info-label">{item.label}</p>
                <p className="contact-info-value">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>

            {/* Name */}
            <div className={`form-group ${errors.name ? 'has-error' : form.name ? 'has-success' : ''}`}>
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <span className="field-error">⚠ {errors.name}</span>}
            </div>

            {/* Email */}
            <div className={`form-group ${errors.email ? 'has-error' : form.email && !errors.email ? 'has-success' : ''}`}>
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <span className="field-error">⚠ {errors.email}</span>}
            </div>

            {/* Service */}
            <div className={`form-group ${errors.service ? 'has-error' : form.service ? 'has-success' : ''}`}>
              <label>Service Needed *</label>
              <select name="service" value={form.service} onChange={handleChange}>
                <option value="">Select a service...</option>
                {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
              </select>
              {errors.service && <span className="field-error">⚠ {errors.service}</span>}
            </div>

            {/* Budget */}
            <div className="form-group">
              <label>Budget Range (Optional)</label>
              <select name="budget" value={form.budget} onChange={handleChange}>
                <option value="">Select budget...</option>
                <option>Under $500</option>
                <option>$500 – $1,000</option>
                <option>$1,000 – $5,000</option>
                <option>$5,000+</option>
              </select>
            </div>

            {/* Message */}
            <div className={`form-group ${errors.message ? 'has-error' : form.message.length >= 20 ? 'has-success' : ''}`}>
              <label>Message *</label>
              <textarea
                name="message"
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={handleChange}
                rows={5}
              />
              <span className="char-count">{form.message.length} / 20 min</span>
              {errors.message && <span className="field-error">⚠ {errors.message}</span>}
            </div>

            <button className="cta-btn" type="submit" style={{ width: '100%' }} disabled={loading}>
              {loading ? <span className="btn-loading">Sending…</span> : 'Send Message →'}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;