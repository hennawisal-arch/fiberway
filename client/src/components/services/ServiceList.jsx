import React from 'react';
import './ServiceList.css';

const SERVICES = [
  {
    title: 'Private Label & OEM Manufacturing',
    body: 'Full production runs under your brand specifications, from fabric sourcing through finished, packed garments.',
  },
  {
    title: 'Product Development & Sampling',
    body: 'Tech pack review, pattern verification, and sample rounds until fit and construction are signed off.',
  },
  {
    title: 'Quality Assurance & Compliance',
    body: 'In-line and final inspections, plus compliance documentation for the markets you sell into.',
  },
  {
    title: 'Fabric & Trim Sourcing',
    body: 'Access to vetted mills and trim suppliers, with options across cotton, blends, and performance fabrics.',
  },
  {
    title: 'Production Planning & Monitoring',
    body: 'Realistic timelines set at order confirmation, tracked against actual factory progress.',
  },
  {
    title: 'Export Documentation & Shipment',
    body: 'Customs paperwork, packing lists, and freight coordination handled so your order clears without delay.',
  },
];

export default function ServiceList() {
  return (
    <section className="service-list">
      <div className="container service-list__grid">
        {SERVICES.map((service) => (
          <div key={service.title} className="service-list__card">
            <h3>{service.title}</h3>
            <p>{service.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
