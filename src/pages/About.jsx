import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">

      {/* Title Section */}
      <h1 className="about-title">About VirtualCareerFair</h1>
      <p className="about-subtitle">
        Revolutionizing how students and professionals connect with employers.
      </p>

      {/* Main Section */}
      <div className="about-main">
        <img
          src="https://images.unsplash.com/photo-1522071901873-411886a10004"
          alt="Handshake"
          className="about-image"
        />

        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            We believe that geography shouldn’t limit career opportunities.
            Our platform breaks down barriers by creating virtual spaces where
            talent meets opportunity, regardless of location.
          </p>

          <p>
            By leveraging cutting-edge technology, we provide an immersive
            experience that replicates the energy and networking potential
            of traditional career fairs, while offering the convenience and
            accessibility of virtual interaction.
          </p>
        </div>
      </div>

      {/* Bottom Features Section */}
      <div className="about-features">

        <div className="feature-card">
          <span className="feature-icon">✔</span>
          <h3>For Job Seekers</h3>
          <p>Discover companies, attend virtual fairs, and apply for jobs.</p>
        </div>

        <div className="feature-card">
          <span className="feature-icon blue">✔</span>
          <h3>For Companies</h3>
          <p>Meet talented candidates and host virtual hiring events.</p>
        </div>

        <div className="feature-card">
          <span className="feature-icon purple">✔</span>
          <h3>For Universities</h3>
          <p>Connect students with global opportunities.</p>
        </div>

      </div>
    </div>
  );
}
