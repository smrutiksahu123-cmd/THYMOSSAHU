import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="nav">
      <Link to="/" className="logo">
        <picture>
          <source srcSet="/img/thymos-logo-flames.avif" type="image/avif" />
          <source srcSet="/img/thymos-logo-flames.webp" type="image/webp" />
          <img src="/img/thymos-logo-flames.png" alt="Thymos Logo" className="logo-icon" />
        </picture>
        <span className="logo-text">Thymos Health</span>
      </Link>

      {menuOpen ? (
        <div className="close-icon" onClick={() => setMenuOpen(false)}>✕</div>
      ) : (
        <div className="hamburger" onClick={() => setMenuOpen(true)}>
          <span></span><span></span><span></span>
        </div>
      )}

      {/* Desktop Menu */}
      <div className="nav-left">
        <Link to="/how-we-work" className={isActive("/how-we-work") ? "active" : ""}>How We Work</Link>
        <Link to="/our-approach" className={isActive("/our-approach") ? "active" : ""}>Proven Approach</Link>
        <Link to="/conditions" className={isActive("/conditions") ? "active" : ""}>Conditions Treated</Link>
        <Link to="/about-us" className={isActive("/about-us") ? "active" : ""}>About</Link>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
        <Link to="/how-we-work" className={isActive("/how-we-work") ? "active" : ""}>How We Work</Link>
        <Link to="/our-approach" className={isActive("/our-approach") ? "active" : ""}>Proven Approach</Link>
        <Link to="/conditions" className={isActive("/conditions") ? "active" : ""}>Conditions Treated</Link>
        <Link to="/about-us" className={isActive("/about-us") ? "active" : ""}>About</Link>
        <Link to="#">Sign In</Link>
        <button
          className="quiz-btn"
          onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
        >Get Started</button>
      </div>

      {/* Desktop Right Side */}
      <div className="nav-right">
        <Link to="#">Sign In</Link>
        <button
          className="quiz-btn"
          onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
        >Get Started</button>
      </div>
    </nav>
  );
};
