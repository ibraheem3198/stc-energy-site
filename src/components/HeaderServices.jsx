import React from 'react';
import '@/styles/HeaderServices.css';
import ServicesImage from '../assets/images/Image-header-services.png';
import PolygonImage from '../assets/images/Polygon-Image.svg';
import PolygonContour from '../assets/images/Polygon-contour.png';


const HeaderServices = ({
  title = "DÉCOUVREZ NOS SERVICES",
  subtitle = "OPTIMISEZ VOTRE PERFORMANCE ÉNERGÉTIQUE",
  desc = "Chez STC Energy, nous plaçons votre projet au cœur de nos priorités. Expertise technique, transparence totale et réactivité sont les piliers de notre engagement pour des solutions énergétiques performantes et durables.",
  image = ServicesImage // importe l'image par défaut en haut du fichier
}) => (
  <section className="services-header">
    <div className="services-header-title">
      <h1>{title}</h1>
    </div>
    <div className="services-header-center">
      <div className="services-hexagon-block">
        <img src={PolygonImage} alt="" className="hexagon-decor hexagon-top-left" draggable="false" />
        <img src={PolygonContour} alt="" className="hexagon-contour" aria-hidden="true" draggable="false" />
        <div className="hexagon">
          <img src={image} alt={subtitle} />
        </div>
        <img src={PolygonImage} alt="" className="hexagon-decor hexagon-bottom-right" draggable="false" />
      </div>
    </div>
    <div className="services-subtitle">
      <h4>{subtitle}</h4>
    </div>
    <div className="services-header-desc">
      {desc}
    </div>
  </section>
);

export default HeaderServices;