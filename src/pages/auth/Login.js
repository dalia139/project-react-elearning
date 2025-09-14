// src/pages/auth/Login.js
import React, { useState } from "react";
import { useNavigate, useLocation, Link as RouterLink } from "react-router-dom";
import { auth, db } from "../../services/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import {
  Box,
  Grid,
  Paper,
  TextField,
  Typography,
  Button,
  Stack,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Visibility, VisibilityOff, EmailOutlined, VpnKeyOutlined } from "@mui/icons-material";

const BG = {
  minHeight: "100vh",
  // uses public/auth-bg.jpg if present; otherwise you still get the overlay gradient
  backgroundImage:
    "linear-gradient(rgba(14, 24, 36, 0.35), rgba(14, 24, 36, 0.35)), url(/auth-bg.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export default function Login() {
  const nav = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "", showPassword: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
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

      const cred = await signInWithEmailAndPassword(auth, form.email.trim(), form.password);
      const user = cred.user;

      let profile = null;
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) profile = snap.data();
      } catch {}

      const userType = profile?.userType || "user";
      const username = profile?.username || user.email?.split("@")[0] || "User";

      localStorage.setItem(
        "authUser",
        JSON.stringify({
          uid: user.uid,
          email: user.email,
          username,
          userType,
          lastLoginAt: new Date().toISOString(),
        })
      );

      setSuccess("Login successful!");
      setTimeout(() => {
        if (userType === "admin") nav("/admin", { replace: true });
        else nav("/home", { replace: true });
      }, 800);
    } catch (err) {
      const code = err?.code || "";
      if (code === "auth/invalid-credential" || code === "auth/wrong-password")
        setErrors({ general: "Invalid email or password." });
      else if (code === "auth/user-not-found")
        setErrors({ general: "No account found for this email." });
      else if (code === "auth/invalid-email") setErrors({ email: "Email is invalid." });
      else if (code?.includes("too-many-requests"))
        setErrors({ general: "Too many attempts. Please try again later." });
      else setErrors({ general: err?.message || "Login failed. Please try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box sx={BG}>
      <Grid container sx={{ minHeight: "100vh" }} alignItems="center" justifyContent="center">
        {/* Left headline */}
        <Grid item xs={12} md={6} sx={{ color: "white", p: { xs: 3, md: 6 } }}>
          <Box sx={{ maxWidth: 700 }}>
            <Typography variant="h2" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
              Improve your skills
              <br /> with eLearning
            </Typography>
          </Box>
        </Grid>

        {/* Right form */}
        <Grid item xs={12} md={5} lg={4} sx={{ p: { xs: 2, md: 4 } }}>
          <Paper elevation={6} sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 4 }}>
            <Stack spacing={2}>
              <Typography variant="h4" fontWeight={800}>
                Log in to your account
              </Typography>

              {errors.general && <Alert severity="error">{errors.general}</Alert>}
              {success && <Alert severity="success">{success}</Alert>}

              <Box component="form" noValidate onSubmit={onSubmit}>
                <Stack spacing={2}>
                  <TextField
                    label="Your e-mail"
                    type="email"
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    error={!!errors.email}
                    helperText={errors.email}
                    autoComplete="email"
                    disabled={busy}
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailOutlined />
                        </InputAdornment>
                      ),
                    }}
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
                      startAdornment: (
                        <InputAdornment position="start">
                          <VpnKeyOutlined />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setField("showPassword", !form.showPassword)}
                            edge="end"
                            aria-label={form.showPassword ? "Hide password" : "Show password"}
                          >
                            {form.showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Stack direction="row" justifyContent="flex-end">
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={busy}
                      sx={{ px: 4, py: 1.2, borderRadius: 3 }}
                    >
                      {busy ? <CircularProgress size={22} /> : "Sign In"}
                    </Button>
                  </Stack>

                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Don’t have an account?
                    <Button
                      component={RouterLink}
                      to="/register"
                      variant="text"
                      size="small"
                      sx={{ textTransform: "none", ml: 0.5 }}
                    >
                      Register
                    </Button>
                  </Typography>
                </Stack>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
