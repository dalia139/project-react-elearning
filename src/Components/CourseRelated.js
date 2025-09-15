import React from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";


 import img1 from "/src/assets/imgs/img1.jpg";
 import img2 from "/src/assets/imgs/img2.jpg";
 import img3 from "/src/assets/imgs/img3.jpg";
 import img4 from "/src/assets/imgs/img4.jpg";
 import img5 from "/src/assets/imgs/img5.jpg";
 import img6 from "/src/assets/imgs/img6.jpg";
 import img7 from "/src/assets/imgs/img7.jpg";
 import img8 from "/src/assets/imgs/img8.jpg";
 


const coursesPopular = [
  { title: "Medical Chemistry: The Molecular Basis...", date: "March 8, 2015", author: "Mike Newton", rating: 60.3, img: img1 },
  { title: "Video Training for Microsoft products", date: "March 1, 2015", author: "Mike Newton", rating: 55.3, img: img2 },
  { title: "Introduction to Biomedical Imaging", date: "January 1, 2016", author: "Mike Newton", rating: 54.5, img: img3 },
  { title: "Principles of Written English, Part 1", date: "December 24, 2014", author: "Mike Newton", rating: 54.5, img: img4 },
];

const coursesRecent = [
  { title: "Principles of Written English, Part 2", date: "February 10, 2017", author: "Mike Newton", views: 793, img: img5 },
  { title: "Entrepreneurship 101: Who is your customer?", date: "February 27, 2017", author: "Mike Newton", views: 732, img: img6 },
  { title: "Evaluating Social Programs", date: "January 1, 2015", author: "Mike Newton", views: 837, img: img7 },
  { title: "Principles of Written English, Part 1", date: "December 24, 2014", author: "Mike Newton", views: 503, img: img8 },
];

const Calendar = () => {
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let days = Array.from({ length: 30 }, (_, i) => i + 1);

  const rows = [];
  while (days.length) rows.push(days.splice(0, 7));

  return (
    <Table size="small" sx={{ flexGrow: 1 }}>
      <TableHead>
        <TableRow>
          {weekDays.map((day) => (
            <TableCell key={day} align="center" sx={{ fontWeight: "bold", border: "none" }}>
              {day}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row, i) => (
          <TableRow key={i}>
            {row.map((day) => (
              <TableCell
                key={day}
                align="center"
                sx={{
                  border: "none",
                  "&:hover": {
                    bgcolor: "#1dbb90",
                    color: "#fff",
                    cursor: "pointer",
                  },
                }}
              >
                {day}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};


const CourseCard = ({ course, type }) => (
  <Card
    sx={{
      display: "flex",
      mb: 2,
      boxShadow: "none",
      "&:hover": { bgcolor: "#f9f9f9" },
    }}
  >
    <CardMedia
      component="img"
      image={course.img}
      alt={course.title}
      sx={{ width: 80, height: 80, borderRadius: 1, mr: 2 }}
    />
    <CardContent sx={{ p: 0 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 0.5 }}>
        {course.title}
      </Typography>
      <Typography variant="caption" sx={{ color: "#2196f3" }}>
        {course.date} by {course.author}{" "}
        {type === "popular" ? `★ ${course.rating}` : `👁 ${course.views}`}
      </Typography>
    </CardContent>
  </Card>
);


export default function CourseRelated() {
  return (
    <Box sx={{ px: 6, py: 6, bgcolor: "#fff" }}>
      <Grid
        container
        spacing={1}   
        alignItems="stretch" 
        justifyContent="space-around"
      >
       
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "none",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 4, textAlign: "center" }}
            >
              Courses Calendar
            </Typography>
            <Calendar />
          </Paper>
        </Grid>

 
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "none",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 4, textAlign: "center" }}
            >
              Popular Courses
            </Typography>
            {coursesPopular.map((course, i) => (
              <CourseCard key={i} course={course} type="popular" />
            ))}
          </Paper>
        </Grid>

        
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "none",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 4, textAlign: "center" }}
            >
              Recent Courses
            </Typography>
            {coursesRecent.map((course, i) => (
              <CourseCard key={i} course={course} type="recent" />
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
