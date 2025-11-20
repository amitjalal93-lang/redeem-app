// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("token"); // ya context se bhi le sakte ho

  if (!isAuthenticated) {
    // agar login nahi hai to redirect
    return <Navigate to="/login" replace />;
  }

  // agar login hai to page allow karo
  return children;
}
