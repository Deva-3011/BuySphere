/**
 * About Us Page
 */

import './Company.css';

const About = () => {
  return (
    <div className="company-page">
      <div className="container">
        <div className="page-header">
          <h1>About BuySphere</h1>
          <p className="tagline">"Never Lose What You Love."</p>
        </div>

        <div className="about-hero">
          <div className="hero-content">
            <h2>Revolutionizing Online Shopping</h2>
            <p>
              BuySphere is more than just an e-commerce platform. We're pioneering the future of 
              online shopping with our innovative state-persistent cart technology that ensures you 
              never lose track of what you love.
            </p>
          </div>
        </div>

        <div className="content-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2025, BuySphere was born from a simple frustration: losing items in your 
            shopping cart. We've all been there - you spend time carefully selecting products, 
            only to have them disappear when you close your browser or switch devices.
          </p>
          <p>
            We set out to solve this problem with cutting-edge technology that keeps your cart 
            synchronized across all your devices, 24/7. Today, we're proud to serve thousands of 
            happy customers who never have to worry about losing their favorite items again.
          </p>
        </div>

        <div className="content-section">
          <h2>Our Mission</h2>
          <p>
            To provide a seamless, frustration-free shopping experience where customers can 
            browse, save, and purchase with complete confidence. We believe shopping online 
            should be as easy and reliable as shopping in person.
          </p>
        </div>

        <div className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Customer First</h3>
              <p>Every decision we make puts our customers' needs and satisfaction at the forefront.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Innovation</h3>
              <p>We continuously improve and adopt new technologies to enhance your experience.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔒</div>
              <h3>Security</h3>
              <p>Your data and privacy are protected with industry-leading security measures.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💚</div>
              <h3>Sustainability</h3>
              <p>We're committed to eco-friendly practices and sustainable business operations.</p>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat">
            <div className="stat-number">50K+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Cart Reliability</div>
          </div>
          <div className="stat">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="stat">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
