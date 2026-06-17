import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import './CtaBand.css';

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>Every successful partnership starts with a conversation.</h2>
          <p>Tell us what you're building, and we'll show you how we can help bring it to production.</p>
        </div>
        <Button as={Link} to="/quote" variant="clay">
          Start a Quote Request
        </Button>
      </div>
    </section>
  );
}
