// ProtectedRoute.js
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import {useAuth } from "./Auth";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    console.log(user);
    return <Navigate to="/login" replace />;
  }

  return children;
}
