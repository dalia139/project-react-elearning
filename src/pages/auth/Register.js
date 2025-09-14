// src/pages/auth/Register.js
import React, { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { auth, db } from "../../services/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

import {
  Box,
  Grid,
  Paper,
  TextField,
  Typography,
  Button,
  Stack,
  Alert,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  CircularProgress,
  InputAdornment,   // ✅ added (fixes previous crash)
} from "@mui/material";
import { EmailOutlined, PersonOutline } from "@mui/icons-material";

const BG = {
  minHeight: "100vh",
  backgroundImage:
    "linear-gradient(rgba(14, 24, 36, 0.35), rgba(14, 24, 36, 0.35)), url(/auth-bg.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const allowedAdminIDs = ["11", "22", "33", "44", "55", "66", "77", "88", "99"];

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "user",
    yourID: "",
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState("");

  const setField = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.username?.trim()) e.username = "Username is required.";
    else if (form.username.trim().length < 3)
      e.username = "Username should be at least 3 characters.";
    const emailRx = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!form.email?.trim()) e.email = "Email is required.";
    else if (!emailRx.test(form.email.trim())) e.email = "Email not valid.";
    if (!form.password) e.password = "Password is required.";
    else if (form.password.length < 6) e.password = "Password should be at least 6 characters.";
    if (!form.confirmPassword) e.confirmPassword = "Confirm password is required.";
    else if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match.";
    if (!form.userType) e.userType = "Please select a user type.";
    if (form.userType === "admin") {
      if (!form.yourID?.trim()) e.yourID = "Admin ID is required for admin users.";
      else if (!allowedAdminIDs.includes(form.yourID.trim())) e.yourID = "Admin ID not valid.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setSuccess("");
    if (!validate()) return;

    try {
      setBusy(true);
      const cred = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);
      const user = cred.user;

      const profile = {
        username: form.username.trim(),
        email: form.email.trim(),
        userType: form.userType,
        yourID: form.userType === "admin" ? form.yourID.trim() : null,
        createdAt: new Date().toISOString(),
      };
      await setDoc(doc(db, "users", user.uid), profile);

      localStorage.setItem(
        "authUser",
        JSON.stringify({
          uid: user.uid,
          email: user.email,
          username: profile.username,
          userType: profile.userType,
          createdAt: profile.createdAt,
        })
      );

      setSuccess("Registration successful!");
      setTimeout(() => {
        if (form.userType === "admin") nav("/admin");
        else nav("/");
      }, 800);
    } catch (err) {
      let msg = "Error registering user. Please try again.";
      if (err?.code === "auth/email-already-in-use") msg = "This email is already in use.";
      if (err?.code === "auth/invalid-email") msg = "Email is invalid.";
      if (err?.code === "auth/weak-password") msg = "Password is too weak (min 6 characters).";
      setErrors({ general: msg });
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
                Create account
              </Typography>

              {errors.general && <Alert severity="error">{errors.general}</Alert>}
              {success && <Alert severity="success">{success}</Alert>}

              <Box component="form" noValidate onSubmit={onSubmit}>
                <Stack spacing={2}>
                  <TextField
                    label="Username"
                    value={form.username}
                    onChange={(e) => setField("username", e.target.value)}
                    error={!!errors.username}
                    helperText={errors.username}
                    autoComplete="username"
                    disabled={busy}
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonOutline />
                        </InputAdornment>
                      ),
                    }}
                  />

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
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailOutlined />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Password"
                        type="password"
                        value={form.password}
                        onChange={(e) => setField("password", e.target.value)}
                        error={!!errors.password}
                        helperText={errors.password}
                        autoComplete="new-password"
                        disabled={busy}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Confirm Password"
                        type="password"
                        value={form.confirmPassword}
                        onChange={(e) => setField("confirmPassword", e.target.value)}
                        error={!!errors.confirmPassword}
                        helperText={errors.confirmPassword}
                        autoComplete="new-password"
                        disabled={busy}
                        fullWidth
                      />
                    </Grid>
                  </Grid>

                  <FormControl component="fieldset" error={!!errors.userType}>
                    <FormLabel>User Type</FormLabel>
                    <RadioGroup
                      row
                      name="user_type"
                      value={form.userType}
                      onChange={(e) => setField("userType", e.target.value)}
                    >
                      <FormControlLabel value="user" control={<Radio />} label="User" />
                      <FormControlLabel value="admin" control={<Radio />} label="Admin" />
                    </RadioGroup>
                  </FormControl>

                  {form.userType === "admin" && (
                    <TextField
                      label="Admin ID"
                      value={form.yourID}
                      onChange={(e) => setField("yourID", e.target.value)}
                      error={!!errors.yourID}
                      helperText={errors.yourID}
                      disabled={busy}
                      fullWidth
                    />
                  )}

                  <Stack direction="row" justifyContent="flex-end">
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={busy}
                      sx={{ px: 4, py: 1.2, borderRadius: 3 }}
                    >
                      {busy ? <CircularProgress size={22} /> : "Register"}
                    </Button>
                  </Stack>

                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Already have an account?
                    <Button
                      component={RouterLink}
                      to="/login"
                      variant="text"
                      size="small"
                      sx={{ textTransform: "none", ml: 0.5 }}
                    >
                      Login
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
