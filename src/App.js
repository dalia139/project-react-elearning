// src/App.js
import React from "react";
import { CssBaseline, Box, Button } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Home from "./pages/Home";                 // 👈 user home
import AdminHome from "./pages/admin/Home";      // 👈 admin home

import ProtectedRoute from "./Components/ProtectedRoute";
import AdminRoute from "./Components/AdminRoute";

const theme = createTheme({ palette: { mode: "light" } });

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ p: 2, display: "flex", gap: 1 }}>
          <Button component={Link} to="/register" variant="contained">Register</Button>
          <Button component={Link} to="/login" variant="text">Login</Button>
          <Button component={Link} to="/home" variant="text">Home</Button>
          <Button component={Link} to="/admin" variant="text">Admin</Button>
        </Box>

        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminHome />
              </AdminRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
