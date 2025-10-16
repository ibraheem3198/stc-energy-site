import React, { useState } from 'react';
import '@/styles/Header.css';
import { Link } from 'react-router-dom';

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="headerChild">
        <Link to="/" className="header-logo-link">
          <img className="headerItem" src="/src/assets/images/Logo_STC-Energy.png" alt="STC Energy Logo" />
        </Link>
      </div>
      <nav className={`nav${open ? ' nav-open' : ''}`}>
        <Link to="/" onClick={() => setOpen(false)}>Accueil</Link>
        <Link to="/Nos-Services" onClick={() => setOpen(false)}>Nos Services</Link>
        <Link to="/Nos-Engagements" onClick={() => setOpen(false)}>Nos Engagements</Link>
        <Link to="/À-Propos" onClick={() => setOpen(false)}>À Propos</Link>
        <Link to="/Contacts" className="btn-contact" onClick={() => setOpen(false)}>Contactez-nous</Link>
      </nav>
      <button
        className={`burger${open ? ' burger-open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
};

export default Header;