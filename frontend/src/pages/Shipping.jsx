/**
 * Shipping Information Page
 */

import './Support.css';

const Shipping = () => {
  return (
    <div className="support-page">
      <div className="container">
        <div className="page-header">
          <h1>Shipping Information</h1>
          <p>Everything you need to know about our shipping options and policies</p>
        </div>

        <div className="content-section">
          <h2>Shipping Options</h2>
          <div className="shipping-options">
            <div className="shipping-card">
              <div className="shipping-icon">🚚</div>
              <h3>Standard Shipping</h3>
              <p className="shipping-time">3-5 Business Days</p>
              <p className="shipping-price">FREE on orders over $50</p>
              <p>$5.99 for orders under $50</p>
            </div>
            <div className="shipping-card">
              <div className="shipping-icon">⚡</div>
              <h3>Express Shipping</h3>
              <p className="shipping-time">1-2 Business Days</p>
              <p className="shipping-price">$14.99</p>
              <p>Order by 2PM EST for same-day processing</p>
            </div>
            <div className="shipping-card">
              <div className="shipping-icon">🌍</div>
              <h3>International Shipping</h3>
              <p className="shipping-time">7-14 Business Days</p>
              <p className="shipping-price">Varies by location</p>
              <p>Customs fees may apply</p>
            </div>
          </div>
        </div>

        <div className="content-section">
          <h2>Processing Time</h2>
          <p>Orders are typically processed within 1-2 business days. You'll receive a confirmation email once your order has been shipped with tracking information.</p>
        </div>

        <div className="content-section">
          <h2>Tracking Your Order</h2>
          <ul className="info-list">
            <li>Once shipped, you'll receive a tracking number via email</li>
            <li>Track your order in the "My Orders" section of your account</li>
            <li>Tracking information updates every 24 hours</li>
            <li>Contact support if you haven't received tracking within 48 hours</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>Shipping Restrictions</h2>
          <p>Some products may have shipping restrictions based on destination. These restrictions will be noted on the product page. We cannot ship to P.O. boxes for certain items.</p>
        </div>

        <div className="content-section">
          <h2>Lost or Damaged Packages</h2>
          <p>If your package is lost or arrives damaged, please contact our support team within 7 days of the expected delivery date. We'll work with the carrier to resolve the issue and ensure you receive your order.</p>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
