import React, { useState, useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    img: "/src/assets/images/download.png",
    title: "Take great courses from the world's best universities",
    subtitle:
      "Our courses are built in partnership with technology leaders and are relevant to industry needs.",
    bg: "/src/assets/images/istockphoto-484715057-612x612.jpg",
  },
  {
    img: "/src/assets/images/download (2).jfif",
    title: "Learn Anytime, Anywhere",
    subtitle: "Flexible learning designed for you.",
    bg: "/src/assets/images/images.jfif",
  },
  {
    img: "/src/assets/images/download (1).jfif",
    title: "Top Teachers & Mentors",
    subtitle: "Learn from industry experts with years of experience.",
    bg: "/src/assets/images/download.jfif",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  // autoplay
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <Box sx={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 1 }}
          style={{
            backgroundImage: `url(${slides[current].bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            padding: "0 24px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              maxWidth: "1200px",
              width: "100%",
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            <motion.img
              src={slides[current].img}
              alt="hero"
              style={{
                width: "500px",
                height: "350px",
                borderRadius: "10px",
                objectFit: "cover",
                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
            />

            <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" } }}>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: "'Shadows Into Light', cursive",
                    fontWeight: "bold",
                    mb: 2,
                    fontSize: { xs: "22px", md: "32px" },
                  }}
                >
                  {slides[current].title}
                </Typography>
                <Typography sx={{ mb: 3 }}>{slides[current].subtitle}</Typography>
                <Button
                  sx={{
                    backgroundColor: "orange",
                    color: "white",
                    fontWeight: "bold",
                    px: 3,
                    py: 1,
                    borderRadius: "6px",
                    "&:hover": { backgroundColor: "#e69500" },
                  }}
                >
                  START LEARNING NOW
                </Button>
              </motion.div>
            </Box>
          </Box>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <Button
        onClick={prevSlide}
        sx={{
          position: "absolute",
          left: 20,
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "rgba(0,0,0,0.5)",
          color: "white",
          minWidth: "40px",
          "&:hover": { backgroundColor: "rgba(0,0,0,0.7)" },
        }}
      >
        <ArrowBackIosNewIcon />
      </Button>
      <Button
        onClick={nextSlide}
        sx={{
          position: "absolute",
          right: 20,
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "rgba(0,0,0,0.5)",
          color: "white",
          minWidth: "40px",
          "&:hover": { backgroundColor: "rgba(0,0,0,0.7)" },
        }}
      >
        <ArrowForwardIosIcon />
      </Button>
    </Box>
  );
};

export default Hero;
