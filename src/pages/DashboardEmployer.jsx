import React from "react";
import "./Dashboard.css";

export default function DashboardEmployer() {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Employer Dashboard</h1>

      <div className="fair-card">
        <h3>UI/UX Designer</h3>
        <p>12 Applications</p>
      </div>

      <div className="fair-card">
        <h3>Full Stack Developer</h3>
        <p>5 Applications</p>
      </div>
    </div>
  );
}
