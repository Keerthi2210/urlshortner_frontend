
import React, { useState } from "react";

function Hero() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  const handleShorten = () => {
    if (!url.trim()) {
      setError("Please enter a URL.");
      setShortUrl("");
      return;
    }

    try {
      const parsedUrl = new URL(
        /^https?:\/\//i.test(url) ? url : `https://${url}`
      );

      if (!parsedUrl.hostname.includes(".")) {
        throw new Error("Invalid URL");
      }

      const code = Math.random().toString(36).substring(2, 8);
      setShortUrl(`linkify.demo/${code}`);
      setError("");
    } catch {
      setError("Please enter a valid URL.");
      setShortUrl("");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${shortUrl}`);
      alert("Short link copied!");
    } catch {
      setError("Unable to copy the link.");
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-label">SIMPLE. SMART. SHAREABLE.</span>

        <h1>
          Shorten Your Links.
          <span> Simplify Your Sharing.</span>
        </h1>

        <p>
          Transform long, complicated URLs into short, shareable links
          in seconds. Manage, track, and share your links effortlessly.
        </p>

        <div className="hero-buttons">
          <a href="/register" className="primary-btn">
            Get Started →
          </a>
          <a href="#features" className="secondary-btn">
            Explore Features
          </a>
        </div>
      </div>

      <div className="url-preview">
        <div className="preview-header">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
          <span className="preview-title">Linkify URL Shortener</span>
        </div>

        <div className="preview-body">
          <h3>Shorten your URL</h3>
          <p>Paste your long link below to get started.</p>

          <input
            type="text"
            placeholder="https://example.com/your-long-url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <button className="shorten-btn" onClick={handleShorten}>
            Shorten URL →
          </button>

          {error && <p className="error-message">{error}</p>}

          {shortUrl && (
            <div className="result-box">
              <div>
                <small>Your demo short link</small>
                <strong>{shortUrl}</strong>
              </div>
              <button onClick={handleCopy}>Copy</button>
            </div>
          )}

          <div className="preview-footer">
            <span>🔒 Simple and secure</span>
            <span>⚡ Fast and easy</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
