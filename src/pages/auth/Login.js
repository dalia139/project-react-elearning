// src/pages/auth/Login.js
import React, { useState } from "react";
import { useNavigate, useLocation, Link as RouterLink } from "react-router-dom";
import { auth, db } from "../../services/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import {
  Paper,
  Box,
  TextField,
  Typography,
  Button,
  Stack,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function Login() {
  const nav = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
    showPassword: false,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");     // ✅ success message
  const [busy, setBusy] = useState(false);

  const setField = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    const emailRx = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!form.email?.trim()) e.email = "Email is required.";
    else if (!emailRx.test(form.email.trim())) e.email = "Email not valid.";
    if (!form.password) e.password = "Password is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    try {
      setBusy(true);
      setErrors({});
      setSuccess("");

      // Auth
      const cred = await signInWithEmailAndPassword(
        auth,
        form.email.trim(),
        form.password
      );
      const user = cred.user;

      // Profile
      let profile = null;
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) profile = snap.data();
      } catch (e) {
        console.warn("Profile read failed:", e);
      }

      const userType = profile?.userType || "user";
      const username = profile?.username || user.email?.split("@")[0] || "User";

      // Session
      const session = {
        uid: user.uid,
        email: user.email,
        username,
        userType, // "admin" | "user"
        lastLoginAt: new Date().toISOString(),
      };
      localStorage.setItem("authUser", JSON.stringify(session));

      // ✅ success message + redirect
      setSuccess("Login successful!");
      setTimeout(() => {
        if (userType === "admin") {
          nav("/admin", { replace: true });
        } else {
          nav("/home", { replace: true });
        }
      }, 800);
    } catch (err) {
      console.error("Login error:", err);
      const code = err?.code || "";
      if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
        setErrors({ general: "Invalid email or password." });
      } else if (code === "auth/user-not-found") {
        setErrors({ general: "No account found for this email." });
      } else if (code === "auth/invalid-email") {
        setErrors({ email: "Email is invalid." });
      } else if (code.includes("too-many-requests")) {
        setErrors({ general: "Too many attempts. Please try again later." });
      } else {
        setErrors({ general: err?.message || "Login failed. Please try again." });
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box sx={{ display: "grid", placeItems: "center", minHeight: "calc(100vh - 120px)" }}>
      <Paper elevation={2} sx={{ p: { xs: 2, sm: 3 }, width: "100%", maxWidth: 520, borderRadius: 3 }}>
        <Stack spacing={2}>
          <Typography variant="h5" fontWeight={700}>Login</Typography>

          {errors.general && <Alert severity="error">{errors.general}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}

          <Box component="form" noValidate onSubmit={onSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
                autoComplete="email"
                disabled={busy}
                fullWidth
              />

              <TextField
                label="Password"
                type={form.showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => setField("password", e.target.value)}
                error={!!errors.password}
                helperText={errors.password}
                autoComplete="current-password"
                disabled={busy}
                fullWidth
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={form.showPassword ? "Hide password" : "Show password"}
                        onClick={() => setField("showPassword", !form.showPassword)}
                        edge="end"
                      >
                        {form.showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button type="submit" variant="contained" size="large" disabled={busy} sx={{ mt: 1 }}>
                {busy ? <CircularProgress size={22} /> : "Login"}
              </Button>

              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Don’t have an account?{" "}
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="text"
                  size="small"
                  sx={{ textTransform: "none", p: 0, ml: 0.5 }}
                >
                  Register
                </Button>
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}
