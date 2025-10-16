import React from 'react';
import Logo from '../assets/images/Logo_STC-Energy.png';
import '@/styles/Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <img src={Logo} alt="STC Energy logo" className="footer-logo" />
      <div className="footer-desc">
        Experts en performance et efficacité énergétique pour un avenir durable
      </div>
    </div>
    <nav className="footer-nav">
      <a href="#home">Accueil</a>
      <a href="#services">Nos services</a>
      <a href="#engagements">Nos engagements</a>
      <a href="#about">À propos</a>
    </nav>
    <div className="footer-contact">
      <span>Contacts <b>@stc-energy.com</b></span>
      <span>+33 7 53 90 69 74</span>
      <span>125 Avenue de l’Energie, 75000 Paris</span>
    </div>
    <hr className="footer-separator" />
    <div className="footer-bottom">
      <span>© 2025 STC Energy</span>
      <span>|</span>
      <a href="#legal">Mentions légales</a>
      <span>|</span>
      <a href="#privacy">Politique de confidentialité</a>
    </div>
    <div className="footer-gradient-bar"></div>
  </footer>
);

export default Footer;