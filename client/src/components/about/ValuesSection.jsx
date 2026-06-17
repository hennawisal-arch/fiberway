import React from 'react';
import './ValuesSection.css';

const VALUES = [
  {
    title: 'Technical Precision',
    body: 'We review tech packs, patterns, and construction details before bulk production begins, catching issues while they are still cheap to fix.',
  },
  {
    title: 'Ethical Manufacturing',
    body: 'We work only with factories that meet compliance and labor standards we would be comfortable explaining to any buyer.',
  },
  {
    title: 'Long-Term Partnership',
    body: 'We measure success by repeat orders, not single transactions — which means showing up reliably across every season.',
  },
];

export default function ValuesSection() {
  return (
    <section className="values-section">
      <div className="container">
        <h2>What guides how we operate</h2>
        <div className="values-section__grid">
          {VALUES.map((v) => (
            <div key={v.title} className="values-section__card">
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
