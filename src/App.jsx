// src/App.jsx
import { Routes, Route } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import { EventProvider } from "./context/EventContext";

// One Navbar handles both public + dashboard states
import Navbar from "./components/Navbar";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Dashboard Pages
import Dashboard from "./pages/Dashboard";
import CareerFairs from "./pages/CareerFairs";
import Companies from "./pages/Companies";
import Profile from "./pages/Profile";
import DashboardSeeker from "./pages/DashboardSeeker";
import DashboardEmployer from "./pages/DashboardEmployer";

function App() {
  const { user } = useAuth();
  const isLoggedIn = !!user;

  return (
    <EventProvider>
      
      {/* Navbar receives login state */}
      <Navbar isLoggedIn={isLoggedIn} user={user} />

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* DASHBOARD ROUTES */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/career-fairs" element={<CareerFairs />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/seeker-dashboard" element={<DashboardSeeker />} />
        <Route path="/employer-dashboard" element={<DashboardEmployer />} />

        {/* FALLBACK */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>

    </EventProvider>
  );
}

export default App;
