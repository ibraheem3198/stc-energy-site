import React from 'react';
import AboutUs from '../components/AboutUs';
import Services from '../components/Services';
import AppelNous from '../components/AppelNous';
import CallToAction from '../components/CallToAction';
import Engagements from '../components/Engagements';
import HeroSection from '../components/HeroSection';


const Home = () => (
  <>
    <HeroSection />
    <AboutUs />
    <Services />
    <Engagements />
    <AppelNous />
    <CallToAction />
  </>
);

export default Home;