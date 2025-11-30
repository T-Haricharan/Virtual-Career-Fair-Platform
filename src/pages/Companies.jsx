import React from "react";

function Companies() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Companies</h2>
      <p>Explore companies participating in career fairs.</p>

      {/* Company Section */}
      <div
        style={{
          marginTop: "25px",
          padding: "25px",
          border: "1px solid #e5e5e5",
          borderRadius: "10px",
          background: "#fafafa",
          maxWidth: "900px",
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>Featured Companies</h3>

        <ul style={{ lineHeight: "1.9", fontSize: "16px" }}>
          <li>
            <strong>Google</strong> – Hiring Software Engineers, Analysts, Cloud
            Specialists
          </li>
          <li>
            <strong>Microsoft</strong> – Hiring Full Stack Developers & AI
            Engineers
          </li>
          <li>
            <strong>Amazon</strong> – Hiring Operations Managers & Data Analysts
          </li>
          <li>
            <strong>Deloitte</strong> – Hiring Financial Analysts & Consultants
          </li>
          <li>
            <strong>Infosys</strong> – Hiring Java Developers & System Engineers
          </li>
        </ul>
      </div>

      {/* What to Expect Section */}
      <div
        style={{
          marginTop: "25px",
          padding: "25px",
          border: "1px solid #e5e5e5",
          borderRadius: "10px",
          background: "white",
          maxWidth: "900px",
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>What You Can Expect</h3>
        <p style={{ fontSize: "16px", lineHeight: "1.8" }}>
          • Meet HR teams and tech leads directly. <br />
          • Attend live company presentations and workshops. <br />
          • Explore job openings across various domains. <br />
          • Get guidance on resumes, interviews, and career paths. <br />
          • Build meaningful connections for future opportunities.
        </p>
      </div>

      {/* Participation Count */}
      <div
        style={{
          marginTop: "25px",
          padding: "20px",
          border: "1px solid #e5e5e5",
          borderRadius: "10px",
          background: "#f7f7f7",
          maxWidth: "900px",
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>Participation Overview</h3>
        <p style={{ fontSize: "16px" }}>
          Over <strong>50+ leading companies</strong> participated in our
          previous career fairs, offering internships and full-time jobs across
          technology, finance, consulting, and more.
        </p>
      </div>
    </div>
  );
}

export default Companies;
