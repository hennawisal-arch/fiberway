import React from 'react';
import ProductCard from './ProductCard.jsx';
import './ProductGrid.css';

export default function ProductGrid({ products, loading, error }) {
  if (loading) return <p className="product-grid__state">Loading catalog…</p>;
  if (error) return <p className="product-grid__state product-grid__state--error">{error}</p>;
  if (!products.length) return <p className="product-grid__state">No products found in this category yet.</p>;

  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}
