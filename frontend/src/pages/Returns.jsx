/**
 * Returns & Refunds Page
 */

import './Support.css';

const Returns = () => {
  return (
    <div className="support-page">
      <div className="container">
        <div className="page-header">
          <h1>Returns & Refunds</h1>
          <p>Our hassle-free return policy - your satisfaction is our priority</p>
        </div>

        <div className="content-section">
          <h2>30-Day Return Policy</h2>
          <p>We offer a 30-day return policy for most items. If you're not completely satisfied with your purchase, you can return it within 30 days of delivery for a full refund or exchange.</p>
        </div>

        <div className="content-section">
          <h2>Return Process</h2>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Initiate Return</h3>
              <p>Log in to your account, go to "My Orders", and click "Request Return" on the order you want to return.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Print Label</h3>
              <p>You'll receive a prepaid return shipping label via email. Print it and attach it to your package.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Ship It Back</h3>
              <p>Drop off your package at any authorized shipping location. Keep your receipt as proof of return.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Get Refunded</h3>
              <p>Once we receive your return, we'll process your refund within 5-7 business days.</p>
            </div>
          </div>
        </div>

        <div className="content-section">
          <h2>Return Requirements</h2>
          <ul className="info-list">
            <li>Items must be unused and in original condition</li>
            <li>Original packaging and tags must be intact</li>
            <li>Include all accessories and documentation</li>
            <li>Return must be initiated within 30 days of delivery</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>Non-Returnable Items</h2>
          <ul className="info-list">
            <li>Personalized or custom-made items</li>
            <li>Perishable goods</li>
            <li>Digital downloads</li>
            <li>Items marked as "Final Sale"</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>Refund Method</h2>
          <p>Refunds will be issued to your original payment method. Please allow 5-10 business days for the refund to appear in your account after we've processed the return.</p>
        </div>

        <div className="content-section">
          <h2>Exchanges</h2>
          <p>To exchange an item, please return the original item and place a new order for the replacement. This ensures you receive your new item as quickly as possible.</p>
        </div>
      </div>
    </div>
  );
};

export default Returns;
