import React from 'react';
import '@/styles/AboutUs.css';
import AboutUsImage from '../assets/images/Image-à-propos.png';
import PolygonImage from '../assets/images/Polygon-Image.svg';
import PolygonContour from '../assets/images/Polygon-contour.png';


const AboutUs = () => {
  return (
    <section id="about" className="about-us">
      
  <div className="about-title">
    <h4>QUI SOMMES NOUS ?</h4>
  </div>
  
  <div className="about-content">
    <div className="about-text">
      <p>
        <strong>STC Energy</strong> est une jeune entreprise spécialisée dans l’
        <strong>efficacité énergétique</strong> et la <strong>rénovation durable</strong>. Nous accompagnons les 
        <strong> particuliers</strong>, <strong>professionnels du bâtiment</strong> et <strong>collectivités</strong> dans 
        <strong> l’analyse</strong>, <strong>l’optimisation</strong> et la mise en œuvre de solutions énergétiques sur mesure.
      </p>
      <p>
        Notre mission : vous aider à <strong>réduire votre consommation d’énergie</strong>, 
        <strong> diminuer votre impact carbone</strong> et <strong>valoriser vos biens immobiliers</strong>. Grâce à une approche à la fois 
        <strong> technique</strong>, <strong>humaine</strong> et <strong>écologique</strong>, nous participons activement à la 
        <strong> transition énergétique</strong> des territoires.
      </p>
      <a href="#more" className="about-link">En savoir plus →</a>
    </div>
   <div className="about-image">
  <img src={PolygonImage} alt="polygon illustration"
    className="hexagon-decor hexagon-top-left" draggable="false" />

    <img src={PolygonContour} alt="Polygon illustration" className="hexagon-contour" aria-hidden="true"
    draggable="false" />
    
  <div className="hexagon">
    <img src={AboutUsImage} alt="Illustration à propos" />
  </div>
 
  <img src={PolygonImage} alt="Illustration à propos"
    className="hexagon-decor hexagon-bottom-right"
    draggable="false"
  />
</div>
  </div>
</section>

  );
};

export default AboutUs;