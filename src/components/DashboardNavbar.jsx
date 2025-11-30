import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function DashboardNavbar() {
  const { setShowFullDashboard } = useEvents();

  return (
    <nav className="dashboard-navbar">

      {/* PUBLIC LINKS FOR LOGGED-IN USERS */}
      <Link to="/" className="nav-item">Home</Link>
      <Link to="/about" className="nav-item">About</Link>
      <Link to="/contact" className="nav-item">Contact</Link>

      {/* DASHBOARD LINKS */}
      <Link
        to="/dashboard"
        onClick={() => setShowFullDashboard(true)}
        className="nav-item"
      >
        Dashboard
      </Link>

      <Link to="/career-fairs" className="nav-item">Career Fairs</Link>
      <Link to="/companies" className="nav-item">Companies</Link>
      <Link to="/profile" className="nav-item">Profile</Link>

    </nav>
  );
}
