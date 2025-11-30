import React, { useState } from "react";
import "./Resume.css";

export default function Resume() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedResume, setUploadedResume] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }

    setUploadedResume(selectedFile);
    alert("Resume uploaded successfully!");
  };

  return (
    <div className="resume-section">

      {/* Upload Resume Section */}
      <div className="resume-card">
        <h2>Upload Resume</h2>
        <p>Your resume helps companies understand your skills and experience.</p>

        <input type="file" onChange={handleFileChange} />

        <button onClick={handleUpload} className="resume-btn">
          Upload Resume
        </button>

        <div className="resume-preview">
          {uploadedResume ? (
            <p>
              <strong>Uploaded Resume:</strong> {uploadedResume.name}
            </p>
          ) : (
            <p>No resume uploaded yet</p>
          )}
        </div>
      </div>

      {/* Skills & Experience Section */}
      <div className="resume-card">
        <h2>Skills & Experience</h2>

        <div className="resume-row">
          <div className="resume-field">
            <label>Skills</label>
            <textarea placeholder="E.g. React, Python, Communication..." />
          </div>

          <div className="resume-field">
            <label>Experience</label>
            <textarea placeholder="Describe your work experience..." />
          </div>
        </div>
      </div>

    </div>
  );
}
