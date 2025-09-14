// src/Components/ProtectedRoute.js
import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  // read minimal session from localStorage (set on Register/Login)
  let isAuthed = false;
  try {
    const raw = localStorage.getItem("authUser");
    const parsed = raw ? JSON.parse(raw) : null;
    isAuthed = !!parsed?.uid;
  } catch {
    isAuthed = false;
  }

  if (!isAuthed) {
    // send them to /login and remember where they wanted to go
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}
