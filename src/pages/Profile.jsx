// src/pages/Profile.jsx
import React, { useState } from "react";
import "./Profile.css";
import { useAuth } from "../context/AuthContext";
import Resume from "./Resume";

export default function Profile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("info");

  // Safely read user fields
  const firstName = user?.firstName || "";
  const lastName = user?.lastName || "";
  const email = user?.email || "";
  const phone = user?.phone || "";
  const location = user?.location || "";

  return (
    <div className="profile-container">
      <h1 className="profile-title">Profile Settings</h1>
      <p className="profile-subtitle">
        Update your information and preferences.
      </p>

      {/* Tabs */}
      <div className="profile-tabs">
        <button
          className={activeTab === "info" ? "active-tab" : ""}
          onClick={() => setActiveTab("info")}
        >
          Personal Info
        </button>

        <button
          className={activeTab === "resume" ? "active-tab" : ""}
          onClick={() => setActiveTab("resume")}
        >
          Resume
        </button>

        <button
          className={activeTab === "pref" ? "active-tab" : ""}
          onClick={() => setActiveTab("pref")}
        >
          Preferences
        </button>
      </div>

      {/* ===== PERSONAL INFO TAB ===== */}
      {activeTab === "info" && (
        <div className="profile-card">
          <h2 className="section-title">Personal Information</h2>
          <p className="section-desc">
            These details were provided during registration and cannot be
            modified.
          </p>

          <div className="profile-row">
            <div className="profile-field">
              <label>First Name</label>
              <input
                type="text"
                value={firstName || "Not Provided"}
                readOnly
              />
            </div>

            <div className="profile-field">
              <label>Last Name</label>
              <input
                type="text"
                value={lastName || "Not Provided"}
                readOnly
              />
            </div>
          </div>

          <div className="profile-field">
            <label>Email</label>
            <input type="text" value={email || "Not Provided"} readOnly />
          </div>

          <div className="profile-field">
            <label>Phone</label>
            <input type="text" value={phone || "Not Provided"} readOnly />
          </div>

          <div className="profile-field">
            <label>Location</label>
            <input type="text" value={location || "Not Provided"} readOnly />
          </div>
        </div>
      )}

      {/* ===== RESUME TAB ===== */}
      {activeTab === "resume" && <Resume />}

      {/* ===== PREFERENCES TAB (simple placeholder) ===== */}
      {activeTab === "pref" && (
        <div className="profile-card">
          <h2 className="section-title">Preferences</h2>
          <p className="section-desc">
            You can add notification and job-match preferences here later.
          </p>
        </div>
      )}
    </div>
  );
}
