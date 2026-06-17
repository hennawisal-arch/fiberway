import React from 'react';
import FabricVisual from '../common/FabricVisual.jsx';
import './ServicesBanner.css';

export default function ServicesBanner() {
  return (
    <section className="services-banner">
      <div className="container services-banner__inner">
        <div className="services-banner__copy">
          <span className="services-banner__eyebrow">What We Do</span>
          <h1>End-to-end sourcing, handled by people who've worked the floor</h1>
          <p>From first tech pack to final shipment, every stage is managed with the same attention to detail.</p>
        </div>
        <div className="services-banner__visual">
          <FabricVisual variant="fabricRolls" label="Fabric rolls used in sourcing and material selection" />
        </div>
      </div>
    </section>
  );
}
