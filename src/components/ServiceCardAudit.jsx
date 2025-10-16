import React, { useState } from 'react';
import '@/styles/ServiceCardAudit.css';
import AuditIcon from '../assets/images/Icon-diagnostic.png'; 
import RenovationIcon from '../assets/images/Icon-renovation.png'; 
import OptimisationIcon from '../assets/images/Icon-optimisation.png';
import EtudeIcon from '../assets/images/Icon-thermique.png';
import InstallationIcon from '../assets/images/Icon-installation.png';



const tabs = [
  { key: 'maison', label: 'Maisons individuelles' },
  { key: 'collectif', label: 'Logements collectifs' },
  { key: 'tertiaire', label: 'Tertiaire' },
  { key: 'dtg', label: 'DTG – Diagnostic Technique Global' },
];

const contents = {
  maison: {
    title: "Audit énergétique personnalisé",
    problem: "Les pertes d’énergie invisibles dans une maison peuvent représenter jusqu’à 40 % des dépenses annuelles. Sans diagnostic précis, les travaux réalisés peuvent être mal priorisés ou inefficaces.",
    service: [
      "Analyse complète de l'isolation, ventilation, chauffage, menuiseries…",
      "Détection des ponts thermiques",
      "Rapport détaillé avec hiérarchisation des travaux recommandés",
      "Estimation des économies potentielles"
    ],
    benefits: [
      "Réduction de vos factures d’énergie",
      "Meilleur confort thermique au quotidien",
      "Valorisation de votre patrimoine immobilier"
    ],
    icon: AuditIcon
  },
  
  collectif: {
    title: "Audit énergétique personnalisé",
    problem: "Les copropriétés sont souvent confrontées à des bâtiments anciens mal isolés. Un audit global est indispensable pour identifier les sources de pertes et planifier des travaux efficaces à l’échelle collective.",
    service: [
      "Audit énergétique global (parties communes et privatives)",
      "Relevés sur site et analyses thermiques",
      "Plan pluriannuel de travaux avec priorisation",
      "Aide à l’obtention des aides (MaPrimeRénov’, CEE…)"
    ],
    benefits: [
      "Vision claire pour la copropriété",
      "Accès à des subventions collectives",
      "Meilleure gestion des charges"
    ],
    icon: AuditIcon
  },

  tertiaire: {
    title: "Audit énergétique personnalisé",
    problem: "Des locaux mal optimisés peuvent coûter très cher à l’entreprise, à la fois en énergie et en image environnementale. Un audit permet de cibler les leviers d’économies.",
    service: [
      "Audit complet du bâtiment tertiaire",
      "Recommandations personnalisées : CVC, éclairage, enveloppe thermique…",
      "Plan d’actions correctives adapté à votre activité",
      "Aide à l'obtention des labels environnementaux (BREEAM, HQE, etc.)"
    ],
    benefits: [
      "Réduction rapide des charges fixes",
      "Valorisation RSE de l’entreprise",
      "Respect des normes environnementales"
    ],
    icon: AuditIcon
  },

  dtg: {
    title: "Audit énergétique personnalisé",
    problem: "Les immeubles anciens ou en pré-rénovation doivent parfois être évalués globalement : état technique, énergétique, structurel. Le DTG est obligatoire dans certains cas (mise en copropriété, rénovation globale…).",
    service: [
      "Diagnostic technique complet du bâtiment (structure, sécurité, équipements)",
      "Audit énergétique intégré",
      "Analyse des besoins de travaux à court/moyen/long terme",
      "Priorisation des interventions et coûts associés"
    ],
    benefits: [
      "Vision globale sur l’état du bâtiment",
      "Aide à la prise de décision collective",
      "Anticipation des dépenses futures"
    ],
    icon: AuditIcon
  },
};

const renovationData = {
  title: "Accompagnement à la rénovation",
  problem: "Entre le choix des matériaux, la sélection des artisans et les aides financières, se lancer dans une rénovation énergétique peut être un casse-tête.",
  service: [
    "Conseils personnalisés sur les solutions adaptées",
    "Aide à la sélection d'entreprises fiables",
    "Aide administrative pour obtenir les subventions (MaPrimeRénov', etc.)",
    "Suivi de chantier sur demande"
  ],
  benefits: [
    "Travaux fiables et performants",
    "Financement optimisé grâce aux aides publiques",
    "Sérénité tout au long du projet"
  ],
  icon: RenovationIcon,
  cta: "Bénéficiez d’un accompagnement sur-mesure"
};

const OptimisationData = {
  title: "Optimisation énergétique pour entreprises",
  problem: "Les locaux mal optimisés coûtent cher aux entreprises, autant en dépenses énergétiques qu’en image environnementale.",
  service: [
    "Audit des bâtiments professionnels",
    "Solutions sur mesure pour bureaux, commerces, entrepôts",
    "Plan d’actions correctives",
    "Aide à l’obtention de labels environnementaux"
  ],
  benefits: [
    "Réduction rapide des charges fixes",
    "Image écoresponsable renforcée",
    "Respect des normes RSE et environnementales"
  ],
  icon: OptimisationIcon,
  cta: "Optimisez la performance de vos locaux"
};


const EtudeData = {
  title: "Études thermiques et simulations",
  problem: "Mieux vaut prévenir que guérir : une bonne étude thermique en amont permet d’éviter les surcoûts après construction ou rénovation.",
  service: [
    "Simulation thermique dynamique",
    "Calcul réglementaire RT2012/RE2020",
    "Recommandations techniques personnalisées",
    "Optimisation du bâti pour un confort été comme hiver"
  ],
  benefits: [
    "Projet sécurisé et conforme aux normes",
    "Optimisation des coûts dès la conception",
    "Confort thermique durable"
  ],
  icon: EtudeIcon,
  cta: "Demandez votre étude thermique"
};

const InstallationData = {
  title: "Installation d’équipements performants",
  problem: "Un matériel vétuste annule souvent les efforts de rénovation énergétique. Remplacer ses équipements est un levier puissant d’économies.",
  service: [
    "Conseil sur les solutions adaptées (pompes à chaleur, isolation, ventilation, etc.)",
    "Mise en relation avec nos partenaires installateurs qualifiés",
    "Suivi de mise en œuvre sur demande"
  ],
  benefits: [
    "Économies immédiates sur la facture",
    "Amélioration du confort thermique",
    "Valorisation énergétique de votre bien"
  ],
  icon: InstallationIcon,
  cta: "Découvrez nos équipements performants"
};






const ServiceCardAudit = () => {
  const [selectedTab, setSelectedTab] = useState('maison');
  const data = contents[selectedTab];

  return (

    <>
    <div className="service-card-container">
      <h2>{data.title}</h2>
      <div className="service-tabs">
        {tabs.map(tab => (
          <button
            key={tab.key}
            className={selectedTab === tab.key ? 'active' : ''}
            onClick={() => setSelectedTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="service-card-content">
        <div className="service-card-left">
          <h3>Problématique client</h3>
          <p>{data.problem}</p>
          <h3>Ce que comprend notre service :</h3>
          <ul>
            {data.service.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <h3>Bénéfices client :</h3>
          <ul>
            {data.benefits.map((item, i) => (
              <li key={i}>✅ {item}</li>
            ))}
          </ul>
        </div>
        <div className="service-card-right">
          <img src={data.icon} alt="" />
        </div>
      </div>
      <div className="service-card-action">
        <button className="cta-orange">Demandez votre diagnostic personnalisé</button>
      </div>
    </div>

          <div className="service-card-container">
        <h2>{renovationData.title}</h2>
        <div className="service-card-content">
          <div className="service-card-left">
            <h3>Problématique client</h3>
            <p>{renovationData.problem}</p>
            <h3>Ce que comprend notre service :</h3>
            <ul>
              {renovationData.service.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <h3>Bénéfices client :</h3>
            <ul>
              {renovationData.benefits.map((item, i) => (
                <li key={i}>✅ {item}</li>
              ))}
            </ul>
          </div>
          <div className="service-card-right">
            <img src={renovationData.icon} alt="" />
          </div>
        </div>
        <div className="service-card-action">
          <button className="cta-orange">{renovationData.cta}</button>
        </div>
      </div>

      <div className="service-card-container">
        <h2>{OptimisationData.title}</h2>
        <div className="service-card-content">
          <div className="service-card-left">
            <h3>Problématique client</h3>
            <p>{OptimisationData.problem}</p>
            <h3>Ce que comprend notre service :</h3>
            <ul>
              {OptimisationData.service.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <h3>Bénéfices client :</h3>
            <ul>
              {OptimisationData.benefits.map((item, i) => (
                <li key={i}>✅ {item}</li>
              ))}
            </ul>
          </div>
          <div className="service-card-right">
            <img src={OptimisationData.icon} alt="" />
          </div>
        </div>
        <div className="service-card-action">
          <button className="cta-orange">{OptimisationData.cta}</button>
        </div>
      </div>

      <div className="service-card-container">
        <h2>{EtudeData.title}</h2>
        <div className="service-card-content">
          <div className="service-card-left">
            <h3>Problématique client</h3>
            <p>{EtudeData.problem}</p>
            <h3>Ce que comprend notre service :</h3>
            <ul>
              {EtudeData.service.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <h3>Bénéfices client :</h3>
            <ul>
              {EtudeData.benefits.map((item, i) => (
                <li key={i}>✅ {item}</li>
              ))}
            </ul>
          </div>
          <div className="service-card-right">
            <img src={EtudeData.icon} alt="" />
          </div>
        </div>
        <div className="service-card-action">
          <button className="cta-orange">{EtudeData.cta}</button>
        </div>
      </div>

      <div className="service-card-container">
        <h2>{InstallationData.title}</h2>
        <div className="service-card-content">
          <div className="service-card-left">
            <h3>Problématique client</h3>
            <p>{InstallationData.problem}</p>
            <h3>Ce que comprend notre service :</h3>
            <ul>
              {InstallationData.service.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <h3>Bénéfices client :</h3>
            <ul>
              {InstallationData.benefits.map((item, i) => (
                <li key={i}>✅ {item}</li>
              ))}
            </ul>
          </div>
          <div className="service-card-right">
            <img src={InstallationData.icon} alt="" />
          </div>
        </div>
        <div className="service-card-action">
          <button className="cta-orange">{InstallationData.cta}</button>
        </div>
      </div>


    </>
  );
};

export default ServiceCardAudit;