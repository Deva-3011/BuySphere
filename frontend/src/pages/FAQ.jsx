/**
 * FAQ Page
 * Frequently Asked Questions
 */

import { useState } from 'react';
import './Support.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Orders & Shipping',
      questions: [
        {
          q: 'How long does shipping take?',
          a: 'Standard shipping typically takes 3-5 business days. Express shipping is available for 1-2 day delivery.'
        },
        {
          q: 'Do you ship internationally?',
          a: 'Yes! We ship to over 100 countries worldwide. International shipping times vary by location.'
        },
        {
          q: 'How can I track my order?',
          a: 'Once your order ships, you\'ll receive a tracking number via email. You can also view your order status in the "My Orders" section.'
        }
      ]
    },
    {
      category: 'Returns & Refunds',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We offer a 30-day return policy for most items. Products must be unused and in original packaging.'
        },
        {
          q: 'How do I initiate a return?',
          a: 'Go to "My Orders", select the order you want to return, and click "Request Return". Follow the instructions provided.'
        },
        {
          q: 'When will I receive my refund?',
          a: 'Refunds are processed within 5-7 business days after we receive your return. The refund will be credited to your original payment method.'
        }
      ]
    },
    {
      category: 'Account & Cart',
      questions: [
        {
          q: 'Why is my cart saved?',
          a: 'BuySphere uses state-persistent cart technology, meaning your cart items are saved even when you log out or close your browser.'
        },
        {
          q: 'Do I need an account to shop?',
          a: 'While you can browse products without an account, you need to create an account to add items to cart and make purchases.'
        },
        {
          q: 'How do I reset my password?',
          a: 'Click on "Forgot Password" on the login page, enter your email, and follow the instructions sent to your inbox.'
        }
      ]
    },
    {
      category: 'Payment',
      questions: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept all major credit cards (Visa, MasterCard, Amex), PayPal, and Apple Pay.'
        },
        {
          q: 'Is my payment information secure?',
          a: 'Yes! We use industry-standard SSL encryption to protect all payment information. We never store your full card details.'
        },
        {
          q: 'Can I use multiple payment methods?',
          a: 'Currently, each order can only be paid with one payment method. We\'re working on adding split payment options.'
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <div className="support-page">
      <div className="container">
        <div className="page-header">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about shopping with BuySphere</p>
        </div>

        <div className="faq-content">
          {faqs.map((category, catIndex) => (
            <div key={catIndex} className="faq-category">
              <h2 className="category-title">{category.category}</h2>
              <div className="faq-list">
                {category.questions.map((item, qIndex) => {
                  const key = `${catIndex}-${qIndex}`;
                  const isOpen = openIndex === key;
                  return (
                    <div key={qIndex} className={`faq-item ${isOpen ? 'open' : ''}`}>
                      <button
                        className="faq-question"
                        onClick={() => toggleFAQ(catIndex, qIndex)}
                      >
                        <span>{item.q}</span>
                        <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                      </button>
                      {isOpen && (
                        <div className="faq-answer">
                          <p>{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="faq-footer">
          <h3>Still have questions?</h3>
          <p>Can't find what you're looking for? Our support team is here to help.</p>
          <a href="/contact" className="btn btn-primary">Contact Support</a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
