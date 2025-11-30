// src/pages/Dashboard.jsx
import React from "react";
import { useEvents } from "../context/EventContext";
import "./Dashboard.css";   // ← make sure this file exists

export default function Dashboard() {
  const { registeredEvents } = useEvents();

  return (
    <div className="dashboard-container">

      {/* Heading */}
      <h1 className="dash-title">Welcome Back!</h1>
      <p className="dash-subtitle">You have successfully logged in.</p>

      {/* --------- TOP CARDS --------- */}
      <div className="dash-grid">
        
        <div className="dash-card">
          <h3>Registered Fairs</h3>
          <p className="dash-number">{registeredEvents.length}</p>
          <span className="dash-trend">+1 from last month</span>
        </div>

        <div className="dash-card">
          <h3>Applications Sent</h3>
          <p className="dash-number">12</p>
          <span className="dash-trend">+4 this week</span>
        </div>

        <div className="dash-card">
          <h3>Company Connections</h3>
          <p className="dash-number">8</p>
          <span className="dash-trend">+2 this week</span>
        </div>

        <div className="dash-card">
          <h3>Messages</h3>
          <p className="dash-number">5</p>
          <span className="dash-trend">2 unread</span>
        </div>

      </div>

      {/* --------- UPCOMING REGISTERED EVENTS --------- */}
      <h2 className="section-heading">Upcoming Career Fairs</h2>

      <div className="registered-events-box">
        {registeredEvents.length > 0 ? (
          registeredEvents.map((event) => (
            <div className="dash-event-card" key={event.id}>
              <h4>{event.title}</h4>
              <p>📅 {event.date}</p>
              <p>⏰ {event.time}</p>
              <p>🏢 {event.companies} companies</p>
            </div>
          ))
        ) : (
          <p className="no-events-text">No registered events yet.</p>
        )}
      </div>

      {/* --------- PROFILE COMPLETION --------- */}
      <h2 className="section-heading">Profile Completion</h2>

      <div className="profile-card">
        <ul>
          <li>✓ Basic Information — <span className="complete">Complete</span></li>
          <li>✓ Resume Uploaded — <span className="complete">Complete</span></li>
          <li>○ Skills & Preferences — <span className="pending">Pending</span></li>
        </ul>

        <button className="complete-btn">Complete Profile</button>
      </div>

    </div>
  );
}
