import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  IconButton,
  Divider,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useNavigate } from "react-router-dom";

const CourseCard = ({
  image,
  title,
  teacher,
  price,
  onEnroll,
  initialFavorite = false,
  onCartClick,
  enrollButtonText = "Enroll",
  learnMoreButtonText = "View Details",
  courseId, 
}) => {
  const [isFavorite, setIsFavorite] = useState(initialFavorite);
  const navigate = useNavigate();

  const handleFavoriteClick = () => setIsFavorite(!isFavorite);

  const handleLearnMore = () => {
    if (!courseId) return; 
    navigate(`/CourseDetails/${courseId}`);
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "translateY(-6px) scale(1.02)",
          boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
        },
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={image}
        alt={title}
        sx={{ objectFit: "cover" }}
      />

      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", mb: 1, lineHeight: 1.3 }}
        >
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          By {teacher}
        </Typography>
        <Typography
          variant="h6"
          sx={{ color: "#00a859", fontWeight: "bold", mb: 2 }}
        >
          {price}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 1.5,
            borderRadius: "8px",
            backgroundColor: "#f9f9f9",
            mb: 3,
          }}
        >
          <IconButton onClick={handleFavoriteClick} color="error">
            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <Button
            variant="outlined"
            sx={{
              borderColor: "#00a859",
              color: "#00a859",
              fontWeight: "bold",
              textTransform: "none",
              px: 2,
              "&:hover": { backgroundColor: "rgba(0,168,89,0.08)" },
            }}
            onClick={onCartClick}
          >
            Add to Cart
          </Button>
        </Box>

        <Divider sx={{ mb: 2 }} />

        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
          <Button
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: "#00a859",
              fontWeight: "bold",
              textTransform: "none",
              "&:hover": { backgroundColor: "#008f47" },
            }}
            onClick={onEnroll}
          >
            {enrollButtonText}
          </Button>
          <Button
            fullWidth
            variant="outlined"
            sx={{
              borderColor: "#00a859",
              color: "#00a859",
              fontWeight: "bold",
              textTransform: "none",
            }}
            onClick={handleLearnMore}
          >
            {learnMoreButtonText}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CourseCard;
