// src/Components/AdminRoute.js
import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function AdminRoute({ children }) {
  const location = useLocation();
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem("authUser"));
  } catch {
    session = null;
  }
  const isAdmin = !!session?.uid && session?.userType === "admin";
  if (!isAdmin) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}
