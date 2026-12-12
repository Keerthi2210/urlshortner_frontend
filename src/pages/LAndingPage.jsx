
import React from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Features from "../components/Features";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <HowItWorks />
        <Features />

        <section className="about-section" id="about">
          <div>
            <span className="section-label">ABOUT LINKIFY</span>
            <h2>Making Link Sharing Simpler</h2>
            <p>
              Linkify helps you transform long and complicated URLs
              into short, easy-to-share links. Our goal is to make
              sharing and managing links simple and convenient.
            </p>
            <a href="/register" className="primary-btn">
              Start Shortening →
            </a>
          </div>

          <div className="about-visual">
            <div className="about-symbol">🔗</div>
            <h3>Long Links. Short Solutions.</h3>
            <p>One simple platform for smarter link sharing.</p>
          </div>
        </section>

        <section className="cta-section">
          <h2>Ready to Simplify Your Links?</h2>
          <p>
            Start creating shorter and more shareable links today.
          </p>
          <a href="/register" className="cta-btn">
            Get Started for Free →
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default LandingPage;
