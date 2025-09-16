// src/pages/Home.js
import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import CoursesSection from "../Components/CoursesSection";
import FeaturesSection from "../Components/FeaturesSection";
import  VideoSection from "../Components/VideoTraining";
import TestimonialSection from "../Components/TestimonialSection";
import Footer from "../Components/Footer";
import ScrollToTop from "../Components/ScrollToTop";
import SideIcons from "../Components/SideIcons";


export default function Home() {
  const nav = useNavigate();

  // read minimal session (set on register/login)
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem("authUser"));
  } catch {
    session = null;
  }
  const username = session?.username || session?.email?.split("@")[0] || "User";

  const handleLogout = async () => {
    try {
      await signOut(auth).catch(() => {});
    } finally {
      localStorage.removeItem("authUser");
      nav("/login", { replace: true });
    }
  };

  return (
    <>
    {/* <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="h5" fontWeight={700}>
          Welcome, {username}
        </Typography>
        <Button variant="outlined" onClick={handleLogout}>
          Logout
        </Button>
      </Stack>


    </Box> */}
    <Navbar />
    <SideIcons/>
    <Hero/>
    <FeaturesSection/>
    <CoursesSection/>
    < VideoSection/>
    <TestimonialSection/>
    <Footer/>
    <ScrollToTop/>
    
    </>
    
  
  );
}
