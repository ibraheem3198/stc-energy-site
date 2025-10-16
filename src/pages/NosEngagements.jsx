import React from 'react';
import HeaderServices from '../components/HeaderServices';
import EngagementsCard from '../components/EngagementsCard';
import EngagementImage from '../assets/images/Image-header-engagements.png'; 
import AuditIcon from '../assets/images/Icon-diagnostic.png'; 
import AccompagnementIcon from '../assets/images/Icon-accompagnement.png'; 
import ConformiteIcon from '../assets/images/Icon-conformité.png';
import EconomieIcon from '../assets/images/Icon-économie.png';
import EngagementIcon from '../assets/images/Icon-engagement.png';

const cards = [
  {
    title: "Audit personnalisé",
    desc: "Nous réalisons un audit énergétique sur mesure de votre logement, local ou bâtiment professionnel afin d’identifier précisément les sources de déperdition énergétique. Notre objectif : vous proposer des recommandations concrètes, adaptées à votre situation, pour maximiser les performances et minimiser les coûts.",
    icon: AuditIcon
  },
  {
    title: "Accompagnement A à Z",
    desc: "Du premier diagnostic jusqu'à la mise en œuvre complète, nous vous accompagnons à chaque étape.Nos experts vous aident à comprendre les leviers d’optimisation énergétique, à choisir les bons partenaires, et à bénéficier des aides financières disponibles.",
    icon: AccompagnementIcon
  },

 {
    title: "Conformité réglementaire",
    desc: "Nos interventions respectent strictement les normes en vigueur (RE2020, DPE, etc.).Vous bénéficiez ainsi de solutions certifiées, conformes aux obligations légales, évitant toute non-conformité en cas de vente, location ou audit obligatoire.",
    icon: ConformiteIcon
  },

  {
    title: "Économies d’énergie assurées",
    desc: "Nous mettons en œuvre des stratégies concrètes pour réduire votre consommation énergétique.Cela inclut des préconisations techniques, des comportements à adopter, ainsi que des installations ciblées pour un retour sur investissement rapide et mesurable.",
    icon: EconomieIcon
  },

  {
    title: "Engagement écologique et énergie verte",
    desc: "Notre démarche privilégie les solutions responsables : énergies renouvelables, matériaux durables, réduction de l’empreinte carbone.Nous vous aidons à participer activement à la transition énergétique, tout en valorisant durablement votre bien.",
    icon: EngagementIcon
  },
  
];

const Engagements = () => (
  <>
    <HeaderServices
      title="NOS ENGAGEMENTS"
      subtitle="AGISSEZ POUR UN AVENIR PLUS VERT"
      desc="Prenez part à notre engagement pour une énergie plus responsable et des bâtiments plus durables."
      image={EngagementImage}
    />
     <div className="engagements-cards-list">
      {cards.map((card, idx) => (
        <EngagementsCard key={idx} {...card} />
      ))}
    </div>
  </>
);

export default Engagements;