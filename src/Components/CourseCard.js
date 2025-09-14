import React from "react";
import { Card, CardContent, CardMedia, Typography, Button, Box } from "@mui/material";

const CourseCard = ({ image, title, teacher, price, details }) => {
  return (
    <Card
      sx={{
        width: 300,
        height: 380,
        borderRadius: "12px",
        overflow: "hidden",
        position: "relative",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        transition: "transform 0.3s",
        "&:hover": { transform: "translateY(-8px)" },
        "&:hover .popup": {
          opacity: 1,
          visibility: "visible",
          transform: "translateY(0)",
        },
      }}
    >
      {/* صورة الكورس */}
      <CardMedia
        component="img"
        height="180"
        image={image}
        alt={title}
        sx={{ objectFit: "cover" }}
      />

      {/* التفاصيل الأساسية */}
      <CardContent>
        <Typography
          gutterBottom
          variant="h6"
          component="div"
          sx={{ fontWeight: "bold", minHeight: "48px" }}
        >
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          By {teacher}
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h6"
            sx={{ color: "#00a859", fontWeight: "bold" }}
          >
            {price}
          </Typography>
          <Button
            size="small"
            sx={{
              backgroundColor: "#00a859",
              color: "white",
              fontWeight: "bold",
              "&:hover": { backgroundColor: "#008f47" },
            }}
          >
            Enroll
          </Button>
        </Box>
      </CardContent>

      {/* Popup يظهر عند hover */}
      <Box
        className="popup"
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "white",
          color: "black",
          borderTop: "1px solid #ddd",
          p: 2,
          opacity: 0,
          visibility: "hidden",
          transform: "translateY(20px)",
          transition: "all 0.3s ease-in-out",
          boxShadow: "0 -4px 10px rgba(0,0,0,0.1)",
          zIndex: 2,
        }}
      >
        <Typography variant="body2" sx={{ mb: 1 }}>
          {details}
        </Typography>
        <Button
          size="small"
          sx={{
            backgroundColor: "#ff5722",
            color: "white",
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#e64a19" },
          }}
        >
          Learn More
        </Button>
      </Box>
    </Card>
  );
};

export default CourseCard;
