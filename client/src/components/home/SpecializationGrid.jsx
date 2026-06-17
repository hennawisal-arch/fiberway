import React from 'react';
import { Link } from 'react-router-dom';
import FabricVisual from '../common/FabricVisual.jsx';
import './SpecializationGrid.css';

const CATEGORIES = [
  { name: 'T-Shirts', variant: 'rack' },
  { name: 'Polo Shirts', variant: 'folded' },
  { name: 'Hoodies & Sweatshirts', variant: 'rack' },
  { name: 'Knitwear & Woven', variant: 'knitwear' },
  { name: 'Private Label', variant: 'foldedDetail' },
];

export default function SpecializationGrid() {
  return (
    <section className="spec-grid">
      <div className="container">
        <div className="spec-grid__heading">
          <span className="spec-grid__eyebrow">Our Specialization</span>
          <h2>Product categories we manufacture</h2>
        </div>
        <div className="spec-grid__row">
          {CATEGORIES.map((cat) => (
            <Link to="/products" key={cat.name} className="spec-grid__card">
              <FabricVisual variant={cat.variant} label={cat.name} />
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
