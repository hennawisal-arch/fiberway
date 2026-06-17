import React from 'react';
import StageTracker from '../common/StageTracker.jsx';
import './ProcessSection.css';

export default function ProcessSection() {
  return (
    <section className="process-section">
      <div className="container">
        <div className="process-section__heading">
          <span className="process-section__eyebrow">How We Work</span>
          <h2>From first sample to final shipment</h2>
          <p>
            Every order moves through the same disciplined process, so you always know
            exactly where your production stands.
          </p>
        </div>
        <div className="process-section__tracker">
          <StageTracker currentStage="Produce" />
        </div>
        <div className="process-section__grid">
          <div>
            <h4>Source</h4>
            <p>We confirm fabric, trims, and factory capacity against your specification.</p>
          </div>
          <div>
            <h4>Develop</h4>
            <p>Tech packs are reviewed and samples are produced for your approval.</p>
          </div>
          <div>
            <h4>Produce</h4>
            <p>Bulk cutting and sewing begin once samples are signed off.</p>
          </div>
          <div>
            <h4>Inspect</h4>
            <p>In-line and final inspections confirm bulk matches the approved sample.</p>
          </div>
          <div>
            <h4>Ship</h4>
            <p>Export documentation and shipment coordination are handled end to end.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
