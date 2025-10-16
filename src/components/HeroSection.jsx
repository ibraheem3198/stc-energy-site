import React from 'react';
import '@/styles/HeroSection.css';
import headerImage from '../assets/images/Image-header-page-accueil.png';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Optimiser la performance énergétique de vos bâtiments</h1>
        <p>
          STC Energy vous accompagne pour réduire vos consommations et améliorer votre confort
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn-primary">Prenez rendez-vous gratuitement</a>
          <a href="#services" className="btn-secondary">Découvrir nos services</a>
        </div>
      </div>
      <div className="hero-right">
        <img src={headerImage} alt="Illustration éolienne" />
      </div>
    </section>
  );
};

export default HeroSection;