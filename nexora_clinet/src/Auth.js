import React, { createContext, useState, useContext } from "react";

// Create context
const AuthContext = createContext();

// Custom hook for easier usage
export const useAuth = () => useContext(AuthContext);

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem('email')); // null = not logged in

  // Login function
  const login = (email,name,dp) => {
    localStorage.setItem("email",email);
    localStorage.setItem("name",name);
    localStorage.setItem("dp",dp);
    setUser(localStorage.getItem('email')); // simple example, replace with real auth
  };

  // Logout function
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
