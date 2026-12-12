
import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <span className="logo-icon">↗</span>
        Linkify
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#about">About Us</a>
      </div>

      <div className="nav-buttons">
        <a href="/login" className="login-btn">Login</a>
        <a href="/register" className="signup-btn">Sign Up</a>
      </div>
    </nav>
  );
}

export default Navbar;
