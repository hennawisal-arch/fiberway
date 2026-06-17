import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <span className="footer__wordmark">Fibreway</span>
          <p>
            Connecting global apparel brands with dependable, transparent manufacturing
            partners across South Asia.
          </p>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/products">Products</Link>
        </div>

        <div className="footer__col">
          <h4>Get Started</h4>
          <Link to="/quote">Request a Quote</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/login">Client Login</Link>
        </div>

        <div className="footer__col">
          <h4>Reach Us</h4>
          <p>hello@fibreway-apparel.com</p>
          <p>+92 1XX XXX XXXX</p>
          <p>Islamabad, Pakistan</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Fibreway Apparel Sourcing. All rights reserved.</span>
      </div>
    </footer>
  );
}
