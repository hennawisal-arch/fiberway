import React from 'react';
import './CategoryFilter.css';

const CATEGORIES = [
  'All',
  'T-Shirts',
  'Polo Shirts',
  'Hoodies & Sweatshirts',
  'Knitwear',
  'Woven Garments',
  'Babywear & Childrenswear',
  'Private Label',
];

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="category-filter">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          className={`category-filter__pill ${active === cat ? 'is-active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
