// src/components/CoursesSection.jsx
import React from "react";
import { Grid, Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CourseCard from "./CourseCard";

const courses = [
  {
    id: 1,
    image: "/src/assets/images/web.jfif",
    title: "Fullstack Web Development",
    teacher: "John Doe",
    price: "$49.99",
    details: "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB.",
  },
  {
    id: 2,
    image: "/src/assets/images/images (2).jfif",
    title: "Data Science with Python",
    teacher: "Jane Smith",
    price: "$59.99",
    details: "Master Pandas, NumPy, ML algorithms, and visualization.",
  },
  {
    id: 3,
    image: "/src/assets/images/images (1).jfif",
    title: "UI/UX Design Fundamentals",
    teacher: "Emily Johnson",
    price: "$39.99",
    details: "Learn Figma, prototyping, and design systems.",
  },
  {
    id: 4,
    image: "/src/assets/images/web.jfif",
    title: "Fullstack Web Development",
    teacher: "John Doe",
    price: "$49.99",
    details: "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB.",
  },
  {
    id: 5,
    image: "/src/assets/images/images (2).jfif",
    title: "Data Science with Python",
    teacher: "Jane Smith",
    price: "$59.99",
    details: "Master Pandas, NumPy, ML algorithms, and visualization.",
  },
  {
    id: 6,
    image: "/src/assets/images/images (1).jfif",
    title: "UI/UX Design Fundamentals",
    teacher: "Emily Johnson",
    price: "$39.99",
    details: "Learn Figma, prototyping, and design systems.",
  },
];

const CoursesSection = () => {
  const navigate = useNavigate();

  const handleEnroll = (title) => {
    alert(`Enrolled in: ${title}`);
  };

  const handleCartClick = (title) => {
    alert(`Added ${title} to cart`);
  };

  return (
    <Box
      sx={{
        py: 8,
        px: { xs: 2, md: 8 },
        textAlign: "center",
        backgroundColor: "#f9f9f9",
      }}
    >
      {/* Title */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 6,
          fontFamily: "'Shadows Into Light', cursive",
          color: "#333",
        }}
      >
        Courses Starting Soon
      </Typography>

      {/* Courses Grid */}
      <Grid container spacing={4} justifyContent="center" sx={{ mb: 6 }}>
        {courses.map((course) => (
          <Grid key={course.id} item xs={12} sm={6} md={4}>
            <CourseCard
              {...course}
              courseId={course.id} 
              onEnroll={() => handleEnroll(course.title)}
              onCartClick={() => handleCartClick(course.title)}
              onLearnMore={() => navigate(`/CourseDetails/${course.id}`)} 
              initialFavorite={false}
              enrollButtonText="Enroll Now"
              learnMoreButtonText="View Details"
            />
          </Grid>
        ))}
      </Grid>

      
      <Button
        variant="contained"
        sx={{
          backgroundColor: "#00a859",
          fontWeight: "bold",
          textTransform: "none",
          px: 4,
          py: 1.2,
          fontSize: "16px",
          "&:hover": { backgroundColor: "#008f47" },
        }}
        onClick={() => navigate("/courses")}
      >
        View All Courses
      </Button>
    </Box>
  );
};

export default CoursesSection;
