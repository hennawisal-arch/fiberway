import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import FabricVisual from '../common/FabricVisual.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__eyebrow">Apparel Sourcing · Pakistan</span>
          <h1 className="hero__title">
            Garments made right,
            <br />
            delivered on time.
          </h1>
          <p className="hero__lead">
            Fibreway partners with fashion brands, retailers, and importers to turn
            designs into finished garments — with clear communication and consistent
            quality at every stage of production.
          </p>
          <div className="hero__actions">
            <Button as={Link} to="/quote" variant="primary">
              Request a Quote
            </Button>
            <Button as={Link} to="/services" variant="secondary">
              Explore Our Services
            </Button>
          </div>
          <div className="hero__stats">
            <div>
              <strong>120+</strong>
              <span>Buyers Served</span>
            </div>
            <div>
              <strong>45 Days</strong>
              <span>Avg. Lead Time</span>
            </div>
            <div>
              <strong>98%</strong>
              <span>On-Time Shipment</span>
            </div>
          </div>
        </div>
        <div className="hero__visual">
          <FabricVisual variant="rack" label="Garments arranged on a production rack" />
        </div>
      </div>
    </section>
  );
}
