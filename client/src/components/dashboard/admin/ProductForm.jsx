import React, { useState } from 'react';
import './ProductForm.css';

const CATEGORIES = [
  'T-Shirts',
  'Polo Shirts',
  'Hoodies & Sweatshirts',
  'Knitwear',
  'Woven Garments',
  'Babywear & Childrenswear',
  'Private Label',
];

const initial = {
  name: '',
  category: CATEGORIES[0],
  description: '',
  minOrderQty: 500,
  leadTimeDays: 45,
};

export default function ProductForm({ onCreated }) {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onCreated({
        ...form,
        minOrderQty: Number(form.minOrderQty),
        leadTimeDays: Number(form.leadTimeDays),
      });
      setForm(initial);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h3>Add a catalog item</h3>
      <div className="product-form__row">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Description
        <textarea name="description" rows="3" value={form.description} onChange={handleChange} required />
      </label>
      <div className="product-form__row">
        <label>
          Min Order Qty
          <input type="number" name="minOrderQty" value={form.minOrderQty} onChange={handleChange} required />
        </label>
        <label>
          Lead Time (days)
          <input type="number" name="leadTimeDays" value={form.leadTimeDays} onChange={handleChange} required />
        </label>
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding…' : 'Add Product'}
      </button>
    </form>
  );
}
