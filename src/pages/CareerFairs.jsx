import React, { useState } from "react";
import "./CareerFairs.css";

export default function CareerFairs() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Tech Career Fair 2024",
      date: "2024-03-15",
      time: "10:00 AM - 4:00 PM",
      companies: 45,
      status: "upcoming"
    },
    {
      id: 2,
      title: "Healthcare Professionals Summit",
      date: "2024-03-22",
      time: "9:00 AM - 3:00 PM",
      companies: 28,
      status: "upcoming"
    },
    {
      id: 3,
      title: "Finance Expo 2023",
      date: "2023-10-10",
      time: "11:00 AM - 5:00 PM",
      companies: 32,
      status: "past"
    }
  ]);

  const handleRegister = (eventId) => {
    setEvents((prevEvents) =>
      prevEvents.map((ev) =>
        ev.id === eventId ? { ...ev, status: "registered" } : ev
      )
    );
  };

  const filteredEvents = events.filter((event) =>
    activeTab === "upcoming"
      ? event.status === "upcoming"
      : activeTab === "registered"
      ? event.status === "registered"
      : event.status === "past"
  );

  return (
    <div className="career-container">

      <h1 className="career-title">Career Fairs</h1>
      <p className="career-subtitle">
        Discover and register for upcoming career fairs.
      </p>

      {/* TABS */}
      <div className="career-tabs">
        <button
          className={`tab ${activeTab === "upcoming" ? "active" : ""}`}
          onClick={() => setActiveTab("upcoming")}
        >
          Upcoming
        </button>

        <button
          className={`tab ${activeTab === "registered" ? "active" : ""}`}
          onClick={() => setActiveTab("registered")}
        >
          Registered
        </button>

        <button
          className={`tab ${activeTab === "past" ? "active" : ""}`}
          onClick={() => setActiveTab("past")}
        >
          Past Events
        </button>
      </div>

      {/* EVENTS */}
      <div className="events-row">
        {filteredEvents.length === 0 ? (
          <p>No events to display.</p>
        ) : (
          filteredEvents.map((event) => (
            <div key={event.id} className="event-card">
              
              {/* STATUS BADGE */}
              <span className={`badge ${event.status}`}>
                {event.status}
              </span>

              <h3 className="event-title">{event.title}</h3>

              <p className="event-text">📅 {event.date}</p>
              <p className="event-text">⏰ {event.time}</p>
              <p className="event-text">🏢 {event.companies} companies participating</p>

              {/* BUTTON */}
              {event.status === "upcoming" ? (
                <button
                  className="details-btn"
                  onClick={() => handleRegister(event.id)}
                >
                  Register Now
                </button>
              ) : (
                <button className="details-btn registered-btn">
                  {event.status === "registered" ? "Registered" : "View Details"}
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
