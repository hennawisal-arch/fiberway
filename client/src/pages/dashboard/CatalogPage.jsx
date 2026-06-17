import React, { useEffect, useState } from 'react';
import DashboardTopbar from '../../components/dashboard/shared/DashboardTopbar.jsx';
import DataTable from '../../components/dashboard/shared/DataTable.jsx';
import ProductForm from '../../components/dashboard/admin/ProductForm.jsx';
import { productsApi } from '../../api/index.js';
import '../../components/dashboard/DashboardLayout.css';
import './CatalogPage.css';

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadProducts() {
    setLoading(true);
    productsApi
      .list()
      .then((res) => setProducts(res.data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }

  useEffect(loadProducts, []);

  async function handleCreate(data) {
    await productsApi.create(data);
    loadProducts();
  }

  async function handleDeactivate(id) {
    await productsApi.remove(id);
    loadProducts();
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'category', label: 'Category' },
    { key: 'minOrderQty', label: 'MOQ', render: (p) => p.minOrderQty.toLocaleString() },
    { key: 'leadTimeDays', label: 'Lead Time', render: (p) => `${p.leadTimeDays}d` },
    {
      key: 'actions',
      label: '',
      render: (p) => (
        <button className="catalog-page__deactivate" onClick={() => handleDeactivate(p._id)}>
          Deactivate
        </button>
      ),
    },
  ];

  return (
    <>
      <DashboardTopbar title="Catalog" />
      <div className="dash-layout__body catalog-page">
        <ProductForm onCreated={handleCreate} />
        <DataTable columns={columns} rows={products} loading={loading} emptyMessage="No products in catalog yet." />
      </div>
    </>
  );
}
