import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
const services = [
  {
    icon: '🎨',
    title: 'Web Design',
    category: 'Design',
    desc: 'Beautiful, responsive websites that captivate your audience and drive conversions.',
    color: '#e94560',
    tags: ['UI/UX', 'Figma', 'Responsive'],
  },
  {
    icon: '⚡',
    title: 'Development',
    category: 'Tech',
    desc: 'Lightning-fast web applications built with cutting-edge technology stacks.',
    color: '#0f3460',
    tags: ['React', 'Node.js', 'APIs'],
  },
  {
    icon: '📈',
    title: 'SEO Optimization',
    category: 'Marketing',
    desc: 'Dominate search rankings with our proven SEO strategies and analytics.',
    color: '#16c79a',
    tags: ['Analytics', 'Keywords', 'Growth'],
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    category: 'Tech',
    desc: 'Native and cross-platform mobile experiences your users will love.',
    color: '#f5a623',
    tags: ['iOS', 'Android', 'Flutter'],
  },
  {
    icon: '🔒',
    title: 'Cyber Security',
    category: 'Security',
    desc: 'Enterprise-grade security to keep your data and customers safe.',
    color: '#7c3aed',
    tags: ['Firewall', 'Audits', 'SSL'],
  },
  {
    icon: '☁️',
    title: 'Cloud Solutions',
    category: 'Tech',
    desc: 'Scalable cloud infrastructure that grows with your business.',
    color: '#06b6d4',
    tags: ['AWS', 'Docker', 'DevOps'],
  },
  {
    icon: '✍️',
    title: 'Content Writing',
    category: 'Marketing',
    desc: 'Compelling content that tells your brand story and converts visitors.',
    color: '#ec4899',
    tags: ['Blogs', 'Copywriting', 'Brand'],
  },
  {
    icon: '🎯',
    title: 'Digital Marketing',
    category: 'Marketing',
    desc: 'Data-driven campaigns across every channel to grow your reach.',
    color: '#f97316',
    tags: ['Ads', 'Social', 'Email'],
  },
];

const categories = ['All', 'Design', 'Tech', 'Marketing', 'Security'];

function Services() {
  const navigate = useNavigate(); 
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchesCategory =
        activeCategory === 'All' || s.category === activeCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !query ||
        s.title.toLowerCase().includes(query) ||
        s.desc.toLowerCase().includes(query) ||
        s.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <section className="services" id="services">
      {/* Section Header */}
      <div className="section-header">
        <span className="section-badge">Our Services</span>
        <h2>
          What We <span className="gradient-text">Offer</span>
        </h2>
        <p>Comprehensive solutions tailored to your business needs</p>
      </div>

      {/* Search + Filter Controls */}
      <div className="services-controls">
        {/* Search Bar */}
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              className="search-clear"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="filter-tabs" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="results-count">
        {filtered.length === 0
          ? 'No services found'
          : `Showing ${filtered.length} service${filtered.length !== 1 ? 's' : ''}`}
      </p>

      {/* Cards Grid */}
      {filtered.length > 0 ? (
        <div className="cards">
          {filtered.map((s, i) => (
            <div className="card" key={i} style={{ '--accent': s.color }}>
              <div className="card-icon">{s.icon}</div>
              <div className="card-category">{s.category}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="card-tags">
                {s.tags.map((tag, j) => (
                  <span className="tag" key={j}>
                    {tag}
                  </span>
                ))}
              </div>
             <div className="card-buttons">
  <button onClick={() => navigate(`/service/${i}`)} className="card-link">
    View Details →
  </button>
  <button onClick={() => navigate('/seller')} className="card-btn-seller">
    Seller Profile
  </button>
</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <span className="no-results-icon">🔎</span>
          <h3>No services found</h3>
          <p>Try a different keyword or category.</p>
          <button
            className="reset-btn"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}

export default Services;