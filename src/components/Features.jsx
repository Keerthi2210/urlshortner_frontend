
import React from "react";

function Features() {
  const features = [
    {
      icon: "⚡",
      title: "Quick URL Shortening",
      description: "Transform lengthy URLs into short links within seconds."
    },
    {
      icon: "📋",
      title: "Easy Sharing",
      description: "Copy your shortened links and share them effortlessly."
    },
    {
      icon: "📁",
      title: "Link Management",
      description: "Keep your shortened URLs organized in one place."
    },
    {
      icon: "📊",
      title: "Click Analytics",
      description: "Track link performance and monitor visitor activity."
    },
    {
      icon: "✨",
      title: "Custom URLs",
      description: "Create personalized short links with custom aliases."
    },
    {
      icon: "📱",
      title: "QR Code Generation",
      description: "Make your shortened links accessible through QR codes."
    }
  ];

  return (
    <section className="section features-section" id="features">
      <div className="section-heading">
        <span className="section-label">OUR FEATURES</span>
        <h2>Everything You Need to Manage Your Links</h2>
        <p>Simple tools to make your link-sharing experience better.</p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
