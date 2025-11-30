// src/components/Navbar.jsx
import React from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ isLoggedIn, user }) {
  const navigate = useNavigate();
  const location = useLocation();

  // User icon initial
  const usernameInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  // Dashboard routes
  const dashboardPaths = [
    "/dashboard",
    "/career-fairs",
    "/companies",
    "/profile",
    "/seeker-dashboard",
    "/employer-dashboard",
  ];

  // ⭐ CORRECTED: Check if CURRENT PAGE starts with any dashboard path
  const isDashboardPage = dashboardPaths.some(path =>
    location.pathname.startsWith(path)
  );

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="navbar-left">
        <NavLink to="/" className="logo">
          VirtualCareerFair
        </NavLink>
      </div>

      {/* CENTER MENU */}
      <div className="navbar-menu">
        {isLoggedIn && isDashboardPage ? (
          <>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? "nav-item active-box" : "nav-item"
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/career-fairs"
              className={({ isActive }) =>
                isActive ? "nav-item active-box" : "nav-item"
              }
            >
              Career Fairs
            </NavLink>

            <NavLink
              to="/companies"
              className={({ isActive }) =>
                isActive ? "nav-item active-box" : "nav-item"
              }
            >
              Companies
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive ? "nav-item active-box" : "nav-item"
              }
            >
              Profile
            </NavLink>
          </>
        ) : (
          <>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-item active-box" : "nav-item"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-item active-box" : "nav-item"
              }
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "nav-item active-box" : "nav-item"
              }
            >
              Contact
            </NavLink>
          </>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-right">

        {isLoggedIn ? (
          <>
            <div className="profile-circle">{usernameInitial}</div>

            <button
              className="logout-btn"
              onClick={() => {
                localStorage.removeItem("user");
                navigate("/login");
                window.location.reload();
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="login-btn" onClick={() => navigate("/login")}>
              Login
            </button>

            <button className="register-btn" onClick={() => navigate("/register")}>
              Register
            </button>
          </>
        )}

      </div>
    </nav>
  );
}
