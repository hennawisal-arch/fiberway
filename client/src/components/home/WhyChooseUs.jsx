import React from 'react';
import './WhyChooseUs.css';

const POINTS = [
  {
    title: 'Transparent Communication',
    body: 'Regular production updates and a single point of contact, so nothing gets lost between sample approval and shipment.',
  },
  {
    title: 'Consistent Quality Control',
    body: 'Inspections at development, in-line, and final stages to ensure bulk production matches the approved sample.',
  },
  {
    title: 'On-Time Delivery Planning',
    body: 'Production schedules are tracked against your dates from day one, with early flags if a risk emerges.',
  },
  {
    title: 'Cost Transparency',
    body: 'Clear, itemized pricing with no hidden charges added after the order is confirmed.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-us">
      <div className="container why-us__inner">
        <div className="why-us__intro">
          <span className="why-us__eyebrow">Why Brands Choose Fibreway</span>
          <h2>Sourcing built on trust, not just price</h2>
          <p>
            Buyers aren't just looking for a supplier — they're looking for a partner who
            treats their order as seriously as they do.
          </p>
        </div>
        <div className="why-us__grid">
          {POINTS.map((point) => (
            <div className="why-us__card" key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
