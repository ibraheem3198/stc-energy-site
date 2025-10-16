import React from 'react';
import '@/styles/HeroContact.css';
import IconLocation from '../assets/images/Icon-position.png';
import IconPhone from '../assets/images/Icon-call.svg';
import IconMail from '../assets/images/Icon-mail.svg';

const HeroContact = () => (
  <section className="hero-contact-section">
    <h1 className="hero-contact-title">STC ENERGY</h1>
    <h2 className="hero-contact-subtitle">Discutons de votre projet énergétique</h2>
    <p className="hero-contact-desc">
      Une question, un besoin ou un projet en tête ? STC Energy est à votre écoute pour vous accompagner vers une performance énergétique durable.
    </p>
    <div className="hero-contact-infos">
      <div className="hero-contact-info">
        <img src={IconLocation} alt="Adresse" />
        <div>
          <strong>125 Avenue de l’Energie, 75000 Paris</strong>
        </div>
      </div>
      <div className="hero-contact-info">
        <img src={IconPhone} alt="Téléphone" />
        <div>
          <strong>07 53 90 69 74</strong>
        </div>
      </div>
      <div className="hero-contact-info">
        <img src={IconMail} alt="Mail" />
        <div>
          <strong>Contacts@stc-energy.com</strong>
          <div>Du lundi au Vendredi</div>
          <div>9H - 17H</div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroContact;