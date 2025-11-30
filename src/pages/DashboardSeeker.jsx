import React from "react";
import "./Dashboard.css";

export default function DashboardSeeker() {
  const stats = [
    { title: "Registered Fairs", value: 3, change: "+1 from last month" },
    { title: "Applications Sent", value: 12, change: "+4 this week" },
    { title: "Company Connections", value: 8, change: "+2 this week" },
    { title: "Messages", value: 5, change: "2 unread" },
  ];

  const upcoming = {
    title: "Tech Career Fair 2024",
    date: "2024-03-15",
    time: "10:00 AM - 4:00 PM",
    companies: 45,
  };

  const profile = {
    progress: 75,
    steps: [
      { step: "Basic Information", status: "Complete" },
      { step: "Resume Uploaded", status: "Complete" },
      { step: "Skills & Preferences", status: "Pending" },
    ],
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Welcome Back!</h1>

      <div className="stats-grid">
        {stats.map((item, i) => (
          <div key={i} className="stat-card">
            <h3>{item.title}</h3>
            <p className="stat-value">{item.value}</p>
            <span className="stat-change">{item.change}</span>
          </div>
        ))}
      </div>

      <h2 className="section-title">Upcoming Career Fairs</h2>

      <div className="fair-card">
        <h3>{upcoming.title}</h3>
        <p>{upcoming.date} • {upcoming.time}</p>
        <p>{upcoming.companies} companies participating</p>
        <button className="btn-primary">View Details</button>
      </div>

      <h2 className="section-title">Profile Completion</h2>

      <div className="profile-card">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${profile.progress}%` }} />
        </div>

        <ul>
          {profile.steps.map((item, i) => (
            <li key={i}>
              {item.step}
              <span className={item.status === "Complete" ? "complete" : "pending"}>
                {item.status}
              </span>
            </li>
          ))}
        </ul>

        <button className="btn-primary">Complete Profile</button>
      </div>
    </div>
  );
}
