
import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#home" className="logo">
            <span className="logo-icon">↗</span>
            Linkify
          </a>
          <p>
            Making link sharing simpler, smarter and more convenient.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-links">
          <h4>Account</h4>
          <a href="/login">Login</a>
          <a href="/register">Sign Up</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Linkify. All rights reserved.</p>
        <p>Shorten. Share. Simplify.</p>
      </div>
    </footer>
  );
}

export default Footer;
