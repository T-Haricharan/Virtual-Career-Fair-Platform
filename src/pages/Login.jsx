import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!name || !password) {
      alert("Please enter both fields!");
      return;
    }

    // Get registered user
    const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!storedUser) {
      alert("No registered user found! Please register first.");
      return;
    }

    // Validate login
    if (
      name.toLowerCase() !==
        `${storedUser.firstName} ${storedUser.lastName}`.trim().toLowerCase() ||
      password !== storedUser.password
    ) {
      alert("Invalid name or password!");
      return;
    }

    // Login → send full user info to AuthContext
    login(storedUser);

    // Redirect based on user role
    storedUser.role === "Employer"
      ? navigate("/employer-dashboard")
      : navigate("/seeker-dashboard");
  };

  return (
    <div className="auth-container-center">
      <div className="auth-card-small">
        <h2 className="auth-title">Login</h2>

        <form onSubmit={handleLogin}>
          <div className="label-row">
            <label>Name:</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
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

          <button type="submit" className="auth-btn-large">
            Login
          </button>
        </form>

        <p className="small-text">
          Don't have an account?{" "}
          <Link to="/register" className="small-link">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
