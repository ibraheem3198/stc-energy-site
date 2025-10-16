import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import './styles/global.css';
import Footer from './components/Footer';
import Home from './pages/Home';
import NosServices from './pages/NosServices';
import NosEngagements from './pages/NosEngagements';
import Apropos from './pages/Apropos';
import Contacts from './pages/Contacts';


const App = () => {
  return (
    <>

    <Router>
    <Header />
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Nos-Services" element={<NosServices />} />
    <Route path="/Nos-Engagements" element={<NosEngagements />} />
     <Route path="/À-propos" element={<Apropos />} />
     <Route path="/Contacts" element={<Contacts />} />
    </Routes>
    <Footer />
  </Router>
    </>
  );
};

export default App;