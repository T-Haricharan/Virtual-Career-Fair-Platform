import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">Virtual Career Fair Platform</h1>

        <p className="hero-subtitle">
          Connect job seekers with employers through virtual career fairs, 
          networking events, and interactive company booths.
        </p>

        <div className="hero-buttons">
          <button className="hero-btn-primary" onClick={() => navigate("/register")}>
            Get Started
          </button>

          <button className="hero-btn-secondary" onClick={() => navigate("/about")}>
            Learn More
          </button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-section">
        <h2 className="why-title">Why Choose Our Platform?</h2>
        <p className="why-desc">
          Experience the future of career fairs with our comprehensive virtual platform.
        </p>
      </section>
    </div>
  );
}
