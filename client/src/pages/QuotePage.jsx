import React from 'react';
import QuoteForm from '../components/quote/QuoteForm.jsx';
import './QuotePage.css';

export default function QuotePage() {
  return (
    <section className="quote-page">
      <div className="container quote-page__inner">
        <div className="quote-page__intro">
          <span className="quote-page__eyebrow">Get Started</span>
          <h1>Request a Sourcing Quote</h1>
          <p>
            Share a few details about what you're looking to produce, and our sourcing
            team will follow up with pricing guidance and next steps — typically within
            one business day.
          </p>
          <ul className="quote-page__list">
            <li>No obligation to proceed after receiving a quote</li>
            <li>Sample development available for most categories</li>
            <li>Custom private label programs welcome</li>
          </ul>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
