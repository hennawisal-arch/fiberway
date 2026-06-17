import React, { useEffect, useMemo, useState } from 'react';
import CategoryFilter from '../components/products/CategoryFilter.jsx';
import ProductGrid from '../components/products/ProductGrid.jsx';
import { productsApi } from '../api/index.js';
import './ProductsPage.css';

export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    productsApi
      .list()
      .then((res) => {
        if (isMounted) {
          setAllProducts(res.data);
          setError('');
        }
      })
      .catch(() => {
        if (isMounted) setError('Could not load the catalog right now. Make sure the API server is running.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return allProducts;
    return allProducts.filter((p) => p.category === activeCategory);
  }, [allProducts, activeCategory]);

  return (
    <section className="products-page">
      <div className="container">
        <div className="products-page__heading">
          <span className="products-page__eyebrow">Our Catalog</span>
          <h1>Product categories we manufacture</h1>
          <p>Browse by category, or request a quote for a custom private label program.</p>
        </div>
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        <ProductGrid products={filtered} loading={loading} error={error} />
      </div>
    </section>
  );
}
