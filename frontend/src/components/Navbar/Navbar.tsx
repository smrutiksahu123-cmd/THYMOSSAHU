import { useState } from "react";
import "./Navbar.css";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav">
    <a href="/" className="logo">
      <picture>
        <source srcSet="/img/thymos-logo-flames.avif" type="image/avif" />
        <source srcSet="/img/thymos-logo-flames.webp" type="image/webp" />
        <img src="/img/thymos-logo-flames.png" alt="Thymos Logo" className="logo-icon" />
      </picture>
    <span className="logo-text">Thymos Health</span>
    </a>
      {menuOpen ? (
      <div className="close-icon" onClick={() => setMenuOpen(false)}>
        ✕
      </div>
    ) : (
      <div className="hamburger" onClick={() => setMenuOpen(true)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    )}
      {/* Desktop Menu */}
      <div className="nav-left">
        <a href="/how-we-work">How We Work</a>
        <a href="/our-approach">Proven Approach</a>
        <a href="/conditions">Conditions Treated</a>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
        <a href="/how-we-work">How We Work</a>
        <a href="/our-approach">Proven Approach</a>
        <a href="/conditions">Conditions Treated</a>
        <a href="#">Sign In</a>
        <button 
          className="quiz-btn"
          onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
          >Get Started</button>
      </div>

      {/* Desktop Right Side */}
      <div className="nav-right">
        <a href="#">Sign In</a>
        <button 
          className="quiz-btn"
          onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
          >Get Started</button>
      </div>
    </nav>
  );
};
