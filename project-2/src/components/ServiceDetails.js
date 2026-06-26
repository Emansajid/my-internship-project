import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const servicesData = {
  1: {
    icon: '🎨',
    title: 'Web Design',
    category: 'Design',
    color: '#e94560',
    price: 49,
    rating: 4.9,
    totalReviews: 128,
    deliveryDays: 3,
    revisions: 'Unlimited',
    desc: `I'll design a stunning, responsive website that captures your brand identity and converts visitors into customers. Every pixel is crafted with purpose — clean layouts, bold typography, and micro-interactions that feel alive.`,
    includes: [
      'Custom UI design (up to 5 pages)',
      'Mobile-responsive layout',
      'Figma source files',
      'Brand color system',
      'Icon set & typography guide',
      '1-week post-delivery support',
    ],
    tags: ['UI/UX', 'Figma', 'Responsive', 'Branding'],
  },
  2: {
    icon: '⚡',
    title: 'Development',
    category: 'Tech',
    color: '#7c3aed',
    price: 99,
    rating: 4.8,
    totalReviews: 94,
    deliveryDays: 7,
    revisions: 3,
    desc: `Production-ready React or Next.js web apps built fast. I handle state management, API integrations, auth, and deployment — so you get a working product, not just a prototype.`,
    includes: [
      'React / Next.js frontend',
      'REST or GraphQL API integration',
      'Authentication (JWT / OAuth)',
      'Database setup (MongoDB / PostgreSQL)',
      'Deployment (Vercel / AWS)',
      'Clean, documented codebase',
    ],
    tags: ['React', 'Node.js', 'APIs', 'TypeScript'],
  },
  3: {
    icon: '📱',
    title: 'Mobile Apps',
    category: 'Tech',
    color: '#f5a623',
    price: 149,
    rating: 5.0,
    totalReviews: 61,
    deliveryDays: 14,
    revisions: 2,
    desc: `Cross-platform mobile apps with Flutter that look and perform like native. From MVP to full product — I cover UI, backend integration, Firebase, and Play Store / App Store submission.`,
    includes: [
      'Flutter cross-platform app (iOS + Android)',
      'Firebase backend integration',
      'Push notifications',
      'Custom animations & transitions',
      'App Store / Play Store submission',
      '2 weeks post-launch support',
    ],
    tags: ['Flutter', 'Firebase', 'iOS', 'Android'],
  },
  4: {
    icon: '📈',
    title: 'SEO Optimization',
    category: 'Marketing',
    color: '#16c79a',
    price: 39,
    rating: 4.7,
    totalReviews: 203,
    deliveryDays: 5,
    revisions: 'Unlimited',
    desc: `Rank higher, drive more traffic. I perform a full technical SEO audit, fix on-page issues, research high-value keywords, and build a content strategy that compounds over time.`,
    includes: [
      'Full technical SEO audit',
      'On-page optimization (up to 10 pages)',
      'Keyword research report',
      'Competitor gap analysis',
      'Google Search Console setup',
      'Monthly performance report',
    ],
    tags: ['Analytics', 'Keywords', 'Growth', 'Content'],
  },
};

const allReviews = [
  { id: 1, name: 'Sara M.', avatar: 'SM', rating: 5, date: 'May 2026', comment: 'Absolutely nailed it. Delivered ahead of schedule and the quality was well beyond what I expected. Will definitely hire again.', serviceId: 1 },
  { id: 2, name: 'James R.', avatar: 'JR', rating: 5, date: 'Apr 2026', comment: 'Clean code, great communication throughout. The app runs perfectly on both platforms. 10/10.', serviceId: 2 },
  { id: 3, name: 'Priya K.', avatar: 'PK', rating: 4, date: 'Apr 2026', comment: 'Very professional. Minor delay on one revision but the final result is fantastic. Highly recommend.', serviceId: 1 },
  // Option 1: Backticks use karo (recommended)
{ id: 4, name: 'Omar A.', avatar: 'OA', rating: 5, date: 'Mar 2026', 
  comment: `Best Flutter developer I've worked with. The animations are buttery smooth and the Firebase integration worked perfectly first try.`, 
  serviceId: 3 },
  { id: 5, name: 'Linda T.', avatar: 'LT', rating: 5, date: 'Mar 2026', comment: 'SEO traffic went up 3x in the first month. Clear reporting and he explained everything step by step.', serviceId: 4 },
  { id: 6, name: 'Bilal H.', avatar: 'BH', rating: 4, date: 'Feb 2026', comment: 'Great design skills. Figma files were well-organized and handoff was smooth for the dev team.', serviceId: 1 },
];

function StarRow({ rating }) {
  return (
    <span className="star-row">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ color: s <= Math.round(rating) ? '#f5a623' : 'rgba(255,255,255,0.2)' }}>★</span>
      ))}
    </span>
  );
}

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const service = servicesData[id] || servicesData[1];
 const filtered = allReviews.filter((r) => r.serviceId === Number(id));
const reviews = filtered.length > 0 ? filtered : allReviews;

  const ratingBreakdown = [
    { stars: 5, pct: 78 },
    { stars: 4, pct: 14 },
    { stars: 3, pct: 5 },
    { stars: 2, pct: 2 },
    { stars: 1, pct: 1 },
  ];

  return (
    <div className="page service-details-page">
      <button className="back-btn" onClick={() => navigate('/seller')}>← Back to Profile</button>

      {/* Service Header */}
      <div className="sd-header" style={{ '--accent': service.color }}>
        <div className="sd-icon">{service.icon}</div>
        <div className="sd-header-info">
          <span className="sd-category">{service.category}</span>
          <h1>{service.title}</h1>
          <div className="sd-meta">
            <span>⭐ {service.rating} ({service.totalReviews} reviews)</span>
            <span>🕐 {service.deliveryDays}-day delivery</span>
            <span>🔄 {service.revisions} revisions</span>
          </div>
          <div className="sd-tags">
            {service.tags.map((t, i) => <span className="tag" key={i}>{t}</span>)}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sd-tabs">
        {['overview', 'includes', 'reviews'].map((tab) => (
          <button
            key={tab}
            className={`sd-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="sd-content">
        {activeTab === 'overview' && (
          <div className="tab-panel">
            <p className="sd-desc">{service.desc}</p>
            <div className="sd-order-card">
              <div className="sd-price-row">
                <span className="sd-price-label">Starting at</span>
                <span className="sd-price">${service.price}</span>
              </div>
              <button className="cta-btn" style={{ width: '100%', marginTop: '1rem' }}
                onClick={() => alert('Order placed! 🎉')}>
                Order Now →
              </button>
              <button className="cta-btn outline" style={{ width: '100%', marginTop: '0.6rem' }}
                onClick={() => navigate('/seller')}>
                Message Seller
              </button>
            </div>
          </div>
        )}

        {activeTab === 'includes' && (
          <div className="tab-panel">
            <h3>What's included</h3>
            <ul className="includes-list">
              {service.includes.map((item, i) => (
                <li key={i}><span className="check-icon">✓</span>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="tab-panel reviews-panel">
            {/* Rating Summary */}
            <div className="rating-summary">
              <div className="rating-big">
                <span className="rating-number">{service.rating}</span>
                <StarRow rating={service.rating} />
                <span className="rating-count">{service.totalReviews} reviews</span>
              </div>
              <div className="rating-bars">
                {ratingBreakdown.map((row) => (
                  <div className="rating-bar-row" key={row.stars}>
                    <span>{row.stars}★</span>
                    <div className="rating-bar-bg">
                      <div className="rating-bar-fill" style={{ width: `${row.pct}%` }} />
                    </div>
                    <span>{row.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Cards */}
            <div className="reviews-list">
              {allReviews.map((r) => (
                <div className="review-card" key={r.id}>
                  <div className="review-header">
                    <div className="reviewer-avatar">{r.avatar}</div>
                    <div className="reviewer-info">
                      <strong>{r.name}</strong>
                      <span className="review-date">{r.date}</span>
                    </div>
                    <StarRow rating={r.rating} />
                  </div>
                  <p className="review-comment">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ServiceDetails;