import React from 'react';
import './ContactInfo.css';

export default function ContactInfo() {
  return (
    <div className="contact-info">
      <h2>Let's talk about your next order</h2>
      <p>Reach out directly, or use the form to send details about your project.</p>

      <div className="contact-info__item">
        <span className="contact-info__label">Email</span>
        <span>hello@fibreway-apparel.com</span>
      </div>
      <div className="contact-info__item">
        <span className="contact-info__label">Phone / WhatsApp</span>
        <span>+92 1XX XXX XXXX</span>
      </div>
      <div className="contact-info__item">
        <span className="contact-info__label">Office</span>
        <span>Islamabad, Pakistan</span>
      </div>
      <div className="contact-info__item">
        <span className="contact-info__label">Response Time</span>
        <span>Within 1 business day</span>
      </div>
    </div>
  );
}
