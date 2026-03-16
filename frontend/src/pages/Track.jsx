/**
 * Track Order Page
 */

import { useState } from 'react';
import './Support.css';

const Track = () => {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock tracking result
    setTrackingResult({
      orderNumber: orderNumber,
      status: 'In Transit',
      estimatedDelivery: 'March 5, 2026',
      timeline: [
        { date: 'Mar 1, 2026 10:30 AM', status: 'Order Placed', completed: true },
        { date: 'Mar 1, 2026 2:15 PM', status: 'Order Processed', completed: true },
        { date: 'Mar 2, 2026 9:00 AM', status: 'Shipped', completed: true },
        { date: 'Mar 3, 2026 1:45 PM', status: 'In Transit', completed: true },
        { date: 'Mar 5, 2026', status: 'Out for Delivery', completed: false },
        { date: 'Mar 5, 2026', status: 'Delivered', completed: false }
      ]
    });
  };

  return (
    <div className="support-page">
      <div className="container">
        <div className="page-header">
          <h1>Track Your Order</h1>
          <p>Enter your order details to check the delivery status</p>
        </div>

        <div className="track-content">
          {!trackingResult ? (
            <form onSubmit={handleSubmit} className="track-form">
              <div className="form-group">
                <label htmlFor="orderNumber">Order Number</label>
                <input
                  type="text"
                  id="orderNumber"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="e.g., ORD-123456"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">Track Order</button>
              <p className="form-note">You can also track your order from the <a href="/orders">My Orders</a> page</p>
            </form>
          ) : (
            <div className="tracking-result">
              <div className="tracking-header">
                <h2>Order #{trackingResult.orderNumber}</h2>
                <span className="tracking-status status-in-transit">{trackingResult.status}</span>
              </div>
              <p className="estimated-delivery">
                <strong>Estimated Delivery:</strong> {trackingResult.estimatedDelivery}
              </p>

              <div className="tracking-timeline">
                {trackingResult.timeline.map((item, index) => (
                  <div key={index} className={`timeline-item ${item.completed ? 'completed' : ''}`}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <div className="timeline-date">{item.date}</div>
                      <div className="timeline-status">{item.status}</div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setTrackingResult(null)}
                className="btn btn-secondary"
              >
                Track Another Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Track;
