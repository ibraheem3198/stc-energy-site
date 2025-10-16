import React from 'react';
import '@/styles/Services.css';
import IconDiag from '../assets/images/Icon-diagnostic.png';
import IconReno from '../assets/images/Icon-renovation.png';
import IconEntreprise from '../assets/images/Icon-optimisation.png';
import IconThermique from '../assets/images/Icon-thermique.png';
import IconEquipement from '../assets/images/Icon-installation.png';
import IconTransition from '../assets/images/Icon-transition.png';

const services = [
  {
    icon: IconDiag,
    title: "Diagnostic énergétique personnalisé",
    desc: "Évaluation complète de la performance de votre logement ou bâtiment, avec des recommandations claires pour gagner en efficacité."
  },
  {
    icon: IconReno,
    title: "Accompagnement à la rénovation",
    desc: "Conseils techniques et accompagnement pour vos travaux de rénovation énergétique, en lien avec les aides disponibles."
  },
  {
    icon: IconEntreprise,
    title: "Optimisation énergétique pour entreprises",
    desc: "Solutions sur mesure pour améliorer la performance énergétique de vos locaux professionnels et réduire vos coûts."
  },
  {
    icon: IconThermique,
    title: "Études thermiques et simulations",
    desc: "Analyse poussée via logiciels thermiques pour garantir une performance optimale avant et après travaux."
  },
  {
    icon: IconEquipement,
    title: "Installation d’équipements performants",
    desc: "Pompes à chaleur, isolation, ventilation : nous travaillons avec des partenaires de confiance pour l'installation."
  },
  {
    icon: IconTransition,
    title: "Conseil en transition énergétique",
    desc: "Stratégies globales pour particuliers et collectivités souhaitant engager une démarche durable et responsable."
  }
];

const Services = () => {
  return (
    <section id="services" className="nos-services">
      <div className="services-title">
        <h4>NOS SERVICES D’AMÉLIORATION ÉNERGÉTIQUE</h4>
      </div>
      <div className="services-grid">
        {services.map((service, idx) => (
          <div className="service-card" key={idx}>
            <img src={service.icon} alt="" className="service-icon" />
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <a href="#more" className="service-link">En savoir plus →</a>
          </div>
        ))}
      </div>
    </section>

  );
};

export default Services;