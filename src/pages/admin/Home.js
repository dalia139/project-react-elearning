// src/pages/admin/Home.js
import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../services/firebase";

export default function AdminHome() {
  const nav = useNavigate();

  let session = null;
  try {
    session = JSON.parse(localStorage.getItem("authUser"));
  } catch {
    session = null;
  }
  const username = session?.username || session?.email?.split("@")[0] || "Admin";

  const handleLogout = async () => {
    try {
      await signOut(auth).catch(() => {});
    } finally {
      localStorage.removeItem("authUser");
      nav("/login", { replace: true });
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="h5" fontWeight={700}>
          Admin Home — Welcome, {username}
        </Typography>
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Stack>

      <Typography sx={{ opacity: 0.9 }}>
        You are logged in as <b>admin</b>.
      </Typography>
    </Box>
  );
}
