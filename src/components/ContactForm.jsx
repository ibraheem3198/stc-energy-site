import React from 'react';
import '@/styles/ContactForm.css';

const ContactForm = () => (
  <section className="contact-form-section">

   <div className="contact-title">
    <h2>CONTACTEZ NOUS</h2>
  </div>

    <form className="contact-form">
      <div className="contact-form-row">
        <input type="text" placeholder="Nom & Prénom" required />
        <input type="tel" placeholder="N° de téléphone" required />
      </div>
      <input type="text" placeholder="Objet" className="contact-form-full" required />
      <textarea placeholder="Message" rows={6} className="contact-form-full" required />
    </form>

     <div className="contact-form-checkbox-row">
        <input type="checkbox" id="privacy" required />
        <label htmlFor="privacy">
          J'ai lu et j'accepte la politique de confidentialité
        </label>
      </div>
      <button type="submit" className="contact-form-btn">
        Envoyer ma demande
      </button>
  </section>
);

export default ContactForm;