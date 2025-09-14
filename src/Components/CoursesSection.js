// src/components/CoursesSection.jsx
import React from "react";
import { Grid, Box , Typography} from "@mui/material";
import CourseCard from "./CourseCard";

const courses = [
  {
    image: "/src/assets/images/web.jfif",
    title: "Fullstack Web Development",
    teacher: "John Doe",
    price: "$49.99",
    details: "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB.",
  },
  {
    image: "/src/assets/images/images (2).jfif",
    title: "Data Science with Python",
    teacher: "Jane Smith",
    price: "$59.99",
    details: "Master Pandas, NumPy, ML algorithms, and visualization.",
  },
  {
    image: "/src/assets/images/images (1).jfif",
    title: "UI/UX Design Fundamentals",
    teacher: "Emily Johnson",
    price: "$39.99",
    details: "Learn Figma, prototyping, and design systems.",
  },
  {
    image: "/src/assets/images/web.jfif",
    title: "Fullstack Web Development",
    teacher: "John Doe",
    price: "$49.99",
    details: "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB.",
  },
  {
    image: "/src/assets/images/images (2).jfif",
    title: "Data Science with Python",
    teacher: "Jane Smith",
    price: "$59.99",
    details: "Master Pandas, NumPy, ML algorithms, and visualization.",
  },
  {
    image: "/src/assets/images/images (1).jfif",
    title: "UI/UX Design Fundamentals",
    teacher: "Emily Johnson",
    price: "$39.99",
    details: "Learn Figma, prototyping, and design systems.",
  },
];

const CoursesSection = () => {
  return (
<Box sx={{ py: 8, px: { xs: 2, md: 8 }, textAlign: "center" }}>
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
      <Grid container spacing={4} justifyContent="center">
        {courses.map((course, index) => (
          <Grid key={index} item xs={12} sm={6} md={4}>
            <CourseCard {...course} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CoursesSection;
