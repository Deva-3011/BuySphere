/**
 * Terms of Service Page
 */

import './Company.css';

const Terms = () => {
  return (
    <div className="company-page">
      <div className="container">
        <div className="page-header">
          <h1>Terms of Service</h1>
          <p>Last updated: March 1, 2026</p>
        </div>

        <div className="policy-content">
          <section className="policy-section">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using BuySphere, you accept and agree to be bound by these Terms of 
              Service. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section className="policy-section">
            <h2>2. Account Registration</h2>
            <p>To use certain features, you must register for an account. You agree to:</p>
            <ul>
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your password</li>
              <li>Be responsible for all activities under your account</li>
              <li>Notify us immediately of any unauthorized use</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>3. Orders and Payments</h2>
            <ul>
              <li>All orders are subject to acceptance and availability</li>
              <li>Prices are subject to change without notice</li>
              <li>We reserve the right to refuse or cancel any order</li>
              <li>Payment must be received before order processing</li>
              <li>You agree to pay all charges incurred by your account</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>4. Product Information</h2>
            <p>
              We strive to provide accurate product descriptions and images. However, we do not 
              warrant that product descriptions, pricing, or other content is accurate, complete, 
              or error-free.
            </p>
          </section>

          <section className="policy-section">
            <h2>5. Shipping and Delivery</h2>
            <ul>
              <li>Delivery times are estimates and not guaranteed</li>
              <li>Risk of loss passes to you upon delivery to the carrier</li>
              <li>We are not responsible for delays caused by shipping carriers</li>
              <li>International orders may be subject to customs fees</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>6. Returns and Refunds</h2>
            <p>
              Our return policy is outlined on our Returns & Refunds page. By making a purchase, 
              you agree to abide by our return policy.
            </p>
          </section>

          <section className="policy-section">
            <h2>7. Prohibited Uses</h2>
            <p>You may not use our service to:</p>
            <ul>
              <li>Violate any laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Transmit harmful code or malware</li>
              <li>Interfere with the operation of the service</li>
              <li>Attempt unauthorized access to our systems</li>
              <li>Engage in fraudulent activities</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>8. Intellectual Property</h2>
            <p>
              All content on BuySphere, including text, graphics, logos, and software, is the 
              property of BuySphere or its licensors and is protected by intellectual property laws.
            </p>
          </section>

          <section className="policy-section">
            <h2>9. Limitation of Liability</h2>
            <p>
              BuySphere shall not be liable for any indirect, incidental, special, consequential, 
              or punitive damages resulting from your use of our service. Our total liability shall 
              not exceed the amount paid by you for the product or service.
            </p>
          </section>

          <section className="policy-section">
            <h2>10. Modifications</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective 
              immediately upon posting. Your continued use of the service constitutes acceptance 
              of the modified terms.
            </p>
          </section>

          <section className="policy-section">
            <h2>11. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of the 
              State of New York, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="policy-section">
            <h2>12. Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us at:
              <br /><br />
              Email: legal@buysphere.com<br />
              Phone: +1 (555) 123-4567
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
