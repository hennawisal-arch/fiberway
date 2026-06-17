import React from 'react';
import { Link } from 'react-router-dom';
import FabricVisual from '../common/FabricVisual.jsx';
import './ProductCard.css';

const VARIANT_BY_CATEGORY = {
  'T-Shirts': 'rack',
  'Polo Shirts': 'folded',
  'Hoodies & Sweatshirts': 'rack',
  Knitwear: 'knitwear',
  'Woven Garments': 'fabricRolls',
  'Babywear & Childrenswear': 'folded',
  'Private Label': 'foldedDetail',
};

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <FabricVisual variant={VARIANT_BY_CATEGORY[product.category] || 'folded'} label={product.name} />
      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card__meta">
          <span>MOQ: {product.minOrderQty.toLocaleString()} pcs</span>
          <span>Lead time: {product.leadTimeDays} days</span>
        </div>
        <Link to="/quote" className="product-card__cta">
          Request Quote →
        </Link>
      </div>
    </div>
  );
}
