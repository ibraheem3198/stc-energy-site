import React from 'react';
import '@/styles/AppelNous.css';
import WhyUsImage from '../assets/images/Image-appel-à-nous.png';
import HexagonDecor from '../assets/images/Polygon-Image.svg';
import HexagonContour from '../assets/images/Polygon-contour.png';
import IconExpertise from '../assets/images/Icon-expert.png';
import IconTransparence from '../assets/images/Icon-transparence.png';
import IconReactivite from '../assets/images/Icon-réactivité.png';


const WhyUs = () => (
  <section className="whyus-section">
    <div className="whyus-title">
    <h4>POURQUOI FAIRE APPEL À NOUS ?</h4>
    </div>
    <div className="whyus-subtitle">
      Chez STC Energy, nous plaçons votre projet au cœur de nos priorités. Expertise technique, transparence totale et réactivité sont les piliers de notre engagement pour des solutions énergétiques performantes et durables.
    </div>

    <div className="whyus-content">
  
  <div className="whyus-image">
  <img src={HexagonDecor} alt="polygon illustration"
    className="hexagon-decor hexagon-top-left" draggable="false" />

  <img src={HexagonContour} alt="Polygon illustration" className="hexagon-contour" aria-hidden="true"
    draggable="false" />
    
  <div className="hexagon">
    <img src={WhyUsImage} alt="Illustration à propos" />
  </div>
 
  <img src={HexagonDecor} alt="Illustration whyus"
    className="hexagon-decor hexagon-bottom-right"
    draggable="false"
  />
</div>

<div className="whyus-points">
  <div className="whyus-point">
    <div className="whyus-icon whyus-orange">
      <img src={IconExpertise} alt="Illustration icon Expertise pointue" />
    </div>
    <div>
      <h3>Expertise pointue</h3>
      <p>
        Bénéficiez d’une équipe d’experts spécialisée dans l’optimisation énergétique des bâtiments résidentiels, professionnels et publics.
      </p>
    </div>
  </div>
  <div className="whyus-point">
    <div className="whyus-icon whyus-blue">
      <img src={IconTransparence} alt="Illustration icon Transparence garantie" />
    </div>
    <div>
      <h3>Transparence garantie</h3>
      <p>
        Chaque étape est expliquée clairement, avec un accompagnement honnête et sans surprise.
      </p>
    </div>
  </div>
  <div className="whyus-point">
    <div className="whyus-icon whyus-green">
      <img src={IconReactivite} alt="Illustration icon Réactivité immédiate" />
    </div>
    <div>
      <h3>Réactivité immédiate</h3>
      <p>
        Des réponses rapides, des interventions efficaces : nous avançons à votre rythme pour concrétiser vos projets sans délai.
      </p>
    </div>
  </div>
</div>

</div>

  </section>
);

export default WhyUs;