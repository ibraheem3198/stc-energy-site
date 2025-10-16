import React from 'react';
import '@/styles/NosValeurs.css';
import IconExpertise from '../assets/images/Icon-expert-à-propos.png';
import IconResponsabilite from '../assets/images/Icon-responsablité.png';
import IconPedagogie from '../assets/images/Icon-transparence.png';
import IconAction from '../assets/images/Icon-réactivité.png';

const valeurs = [
  {
    icon: IconExpertise,
    title: "Expertise technique",
    desc: "Une veille constante et des partenaires de confiance pour des interventions efficaces et certifiées."
  },
  {
    icon: IconResponsabilite,
    title: "Responsabilité environnementale",
    desc: "Chaque solution est pensée pour minimiser l’impact écologique, promouvoir les énergies renouvelables et viser la sobriété énergétique."
  },
  {
    icon: IconPedagogie,
    title: "Transparence et pédagogie",
    desc: "Nous expliquons chaque étape et chaque choix. Nos clients comprennent, décident et avancent sereinement."
  },
  {
    icon: IconAction,
    title: "Action concrète",
    desc: "Nous privilégions l’impact : des résultats visibles, mesurables et durables."
  }
];

const NosValeurs = () => (
  <section className="valeurs-section">
     <div className="valeurs-title">
    <h2>NOS VALEURS</h2>
  </div>

    
    <h4 className="valeurs-subtitle">Nos piliers au quotidien</h4>

    <div className="valeurs-grid">
      {valeurs.map((valeur, idx) => (
        <div className="valeur-card" key={idx}>
          <div className="valeur-icon">
            <img src={valeur.icon} alt="" />
          </div>
          <div>
            <h3>{valeur.title}</h3>
            <p>{valeur.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default NosValeurs;