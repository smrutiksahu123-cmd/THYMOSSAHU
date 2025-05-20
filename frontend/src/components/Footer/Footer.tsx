import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; 2025 Thymos Health. All rights reserved.</p>
      <nav className="footer-nav">
        <a href="/about-us" className="footer-link">About Us</a>
        <span className="footer-separator">|</span>
        <a href="/privacy-policy" className="footer-link">Privacy Policy</a>
        <span className="footer-separator">|</span>
        <a href="/terms-of-service" className="footer-link">Terms of Service</a>
        </nav>
    </footer>
  );
};
