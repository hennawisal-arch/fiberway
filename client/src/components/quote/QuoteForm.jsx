import React, { useState } from 'react';
import Button from '../common/Button.jsx';
import { quotesApi } from '../../api/index.js';
import './QuoteForm.css';

const CATEGORIES = [
  'T-Shirts',
  'Polo Shirts',
  'Hoodies & Sweatshirts',
  'Knitwear',
  'Woven Garments',
  'Babywear & Childrenswear',
  'Private Label',
];

const initialState = {
  guestName: '',
  guestEmail: '',
  guestCompany: '',
  productCategory: CATEGORIES[0],
  targetQuantity: '',
  targetPriceUSD: '',
  details: '',
};

export default function QuoteForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    try {
      await quotesApi.submit({
        ...form,
        targetQuantity: Number(form.targetQuantity),
        targetPriceUSD: form.targetPriceUSD ? Number(form.targetPriceUSD) : undefined,
      });
      setStatus('success');
      setForm(initialState);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="quote-form__success">
        <h3>Request received.</h3>
        <p>A member of our sourcing team will reach out within one business day with next steps.</p>
        <Button variant="secondary" onClick={() => setStatus('idle')}>
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <div className="quote-form__row">
        <label>
          Full Name
          <input name="guestName" value={form.guestName} onChange={handleChange} required />
        </label>
        <label>
          Work Email
          <input type="email" name="guestEmail" value={form.guestEmail} onChange={handleChange} required />
        </label>
      </div>

      <label>
        Company Name
        <input name="guestCompany" value={form.guestCompany} onChange={handleChange} required />
      </label>

      <div className="quote-form__row">
        <label>
          Product Category
          <select name="productCategory" value={form.productCategory} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label>
          Target Quantity (pcs)
          <input
            type="number"
            min="1"
            name="targetQuantity"
            value={form.targetQuantity}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <label>
        Target Price (USD/pc, optional)
        <input type="number" min="0" step="0.01" name="targetPriceUSD" value={form.targetPriceUSD} onChange={handleChange} />
      </label>

      <label>
        Project Details
        <textarea
          name="details"
          rows="5"
          placeholder="Tell us about the collection, timeline, and any specific requirements."
          value={form.details}
          onChange={handleChange}
          required
        />
      </label>

      {status === 'error' && (
        <p className="quote-form__error">
          Something went wrong submitting your request. Please check your connection and try again.
        </p>
      )}

      <Button type="submit" variant="primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting…' : 'Submit Quote Request'}
      </Button>
    </form>
  );
}
