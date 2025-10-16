import React from 'react';
import '@/styles/HeroAbout.css';
import heroAboutImage from '../assets/images/Image-header à-propos.png';
import PolygonImage from '../assets/images/Polygon-Image.svg';
import PolygonContour from '../assets/images/Polygon-contour.png';

const HeroAbout = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>STC Energy : acteurs engagés de la performance énergétique</h1>
        <p>
          Nous croyons qu’améliorer la performance énergétique des bâtiments est un levier essentiel pour un avenir plus durable. Et nous agissons concrètement.
        </p>
        </div>
      
      <div className="about-image">
        <img src={PolygonImage} alt="polygon illustration"
          className="hexagon-decor hexagon-top-left" draggable="false" />
      
          <img src={PolygonContour} alt="Polygon illustration" className="hexagon-contour" aria-hidden="true"
          draggable="false" />
          
        <div className="hexagon">
          <img src={heroAboutImage} alt="Illustration à propos" />
        </div>
       
        <img src={PolygonImage} alt="Illustration à propos"
          className="hexagon-decor hexagon-bottom-right"
          draggable="false"
        />
      </div>
    </section>
  );
};

export default HeroAbout;