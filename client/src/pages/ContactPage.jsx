import React from 'react';
import ContactInfo from '../components/contact/ContactInfo.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <section className="contact-page">
      <div className="container contact-page__inner">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
  );
}
