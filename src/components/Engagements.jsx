import React from 'react';
import '@/styles/Engagements.css';
import IconAudit from '../assets/images/Icon-diagnostic.png';
import IconAccompagnement from '../assets/images/Icon-accompagnement.png';
import IconConfort from '../assets/images/Icon-conformité.png';
import IconEconomies from '../assets/images/Icon-économie.png';
import IconEngagement from '../assets/images/Icon-engagement.png';

const engagements = [
  {
    icon: IconAudit,
    title: "Audit personnalisé",
    desc: "Évaluation sur mesure de vos besoins énergétiques pour des solutions précises et performantes."
  },
  {
    icon: IconAccompagnement,
    title: "Accompagnement A à Z",
    desc: "Un suivi complet, de l’analyse initiale à la mise en œuvre de vos projets d’efficacité énergétique."
  },
  {
    icon: IconConfort,
    title: "Conformité réglementaire",
    desc: "Des interventions certifiées, en conformité avec les dernières normes et réglementations énergétiques."
  },
  {
    icon: IconEconomies,
    title: "Économies d’énergie assurées",
    desc: "Des solutions concrètes pour réduire vos consommations, optimiser vos coûts et valoriser votre patrimoine."
  },
  {
    icon: IconEngagement,
    title: "Engagement écologique et énergie verte",
    desc: "Priorité donnée aux solutions durables et responsables pour promouvoir les énergies renouvelables et réduire votre empreinte carbone."
  }
  
];

const Engagements = () => {
  return (
    <section id="engagements" className="nos-engagements">
      <div className="engagements-title">
        <h4>NOS ENGAGEMENTS</h4>
      </div>
      <div className="engagements-grid">
        {engagements.map((engagements, idx) => (
          <div className="engagements-card" key={idx}>
            <img src={engagements.icon} alt="" className="engagements-icon" />
            <h3>{engagements.title}</h3>
            <p>{engagements.desc}</p>
            <a href="#more" className="engagements-link">En savoir plus →</a>
          </div>
        ))}
      </div>
    </section>

  );
};

export default Engagements;