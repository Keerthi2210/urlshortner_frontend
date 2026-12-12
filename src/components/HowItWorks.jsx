
import React from "react";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "🔗",
      title: "Paste Your Link",
      description: "Enter the long URL you want to shorten."
    },
    {
      number: "02",
      icon: "⚡",
      title: "Generate Short Link",
      description: "Generate a compact and shareable URL in seconds."
    },
    {
      number: "03",
      icon: "🚀",
      title: "Share Anywhere",
      description: "Copy your shortened link and share it anywhere."
    }
  ];

  return (
    <section className="section how-section" id="how-it-works">
      <div className="section-heading">
        <span className="section-label">HOW IT WORKS</span>
        <h2>Shorten Your Links in 3 Simple Steps</h2>
        <p>Getting started with Linkify is quick and effortless.</p>
      </div>

      <div className="steps-grid">
        {steps.map((step) => (
          <div className="step-card" key={step.number}>
            <span className="step-number">{step.number}</span>
            <div className="step-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
