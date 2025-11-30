import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Job Seeker");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill in all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Split name → first + last
    const parts = name.trim().split(" ");
    const firstName = parts[0];
    const lastName = parts.length > 1 ? parts.slice(1).join(" ") : "";

    // Save user data for login & profile usage
    const userData = {
      firstName,
      lastName,
      email,
      phone: "",
      location: "",
      role,
      password,
    };

    // Save to localStorage (Login will read it)
    localStorage.setItem("registeredUser", JSON.stringify(userData));

    alert("Registration successful!");
    navigate("/login");
  };

  return (
    <div className="auth-container-center">
      <div className="auth-card-small">
        <h2 className="auth-title">Register</h2>

        <form onSubmit={handleRegister}>
          <div className="label-row">
            <label>Name:</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="label-row">
            <label>Email:</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="label-row">
            <label>Password:</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="label-row">
            <label>Confirm Password:</label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <div className="label-row">
            <label>Role:</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Job Seeker">Job Seeker</option>
              <option value="Employer">Employer</option>
            </select>
          </div>

          <button type="submit" className="auth-btn-large">
            Register
          </button>
        </form>

        <p className="small-text">
          Already have an account?{" "}
          <Link to="/login" className="small-link">Login</Link>
        </p>
      </div>
    </div>
  );
}
