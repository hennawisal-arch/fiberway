import React from 'react';
import FabricVisual from '../common/FabricVisual.jsx';
import './AboutIntro.css';

export default function AboutIntro() {
  return (
    <section className="about-intro">
      <div className="container about-intro__inner">
        <div className="about-intro__copy">
          <span className="about-intro__eyebrow">About Fibreway</span>
          <h1>Built on production floors, not boardrooms</h1>
          <p>
            Fibreway Apparel Sourcing was founded by a team with direct experience inside
            garment factories, not just around them. That hands-on background shapes how
            we manage every order — with a focus on the technical details that determine
            whether a bulk shipment matches the sample buyers approved.
          </p>
        </div>
        <div className="about-intro__visual">
          <FabricVisual variant="factory" label="Garment production floor" />
        </div>
      </div>
    </section>
  );
}
