// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load user from localStorage (persist login)
  const storedUser = localStorage.getItem("user");
  const [user, setUser] = useState(storedUser ? JSON.parse(storedUser) : null);

  /**
   * login() supports:
   *  1️⃣ login("Haricharan") → old behavior (name only)
   *  2️⃣ login({ firstName, lastName, email, phone, location }) → new behavior
   */
  const login = (data) => {
    let newUser;

    if (typeof data === "string") {
      // OLD BEHAVIOR
      newUser = {
        name: data,
        firstName: data,
        lastName: "",
        email: "",
        phone: "",
        location: "",
        initial: data.charAt(0).toUpperCase(),
      };
    } else {
      // NEW BEHAVIOR (structured profile data)
      const first = data.firstName || "";
      const last = data.lastName || "";

      newUser = {
        firstName: first,
        lastName: last,
        email: data.email || "",
        phone: data.phone || "",
        location: data.location || "",
        name: first + (last ? " " + last : ""),
        initial: first.charAt(0).toUpperCase(),
      };
    }

    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
