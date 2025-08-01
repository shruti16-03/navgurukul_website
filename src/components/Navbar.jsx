import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            <img src="/logo.png" alt="Navgurukul Logo" />
          </NavLink>
        </div>

        <div className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/about" onClick={() => setMenuOpen(false)}>About Us</NavLink></li>
          <li><NavLink to="/council&details" onClick={() => setMenuOpen(false)}>Details & Councils</NavLink></li>
          <li><NavLink to="/blogs" onClick={() => setMenuOpen(false)}>Blogs</NavLink></li>
          <li><NavLink to="/enroll" onClick={() => setMenuOpen(false)}>Enroll</NavLink></li>
          <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
