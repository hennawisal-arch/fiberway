import React, { useState } from 'react';
import Button from '../common/Button.jsx';
import './ContactForm.css';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // This form is intentionally simple (no dedicated backend route yet);
    // wire it to a /api/contact endpoint or your quotes API if you want
    // these messages persisted alongside quote requests.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="contact-form__success">
        <h3>Message sent.</h3>
        <p>We'll get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input type="email" name="email" value={form.email} onChange={handleChange} required />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
      </label>
      <Button type="submit" variant="primary">
        Send Message
      </Button>
    </form>
  );
}
