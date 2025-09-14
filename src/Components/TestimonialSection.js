import { Box, Typography, Avatar } from "@mui/material";
import Slider from "react-slick";

export default function TestimonialSection() {
  const testimonials = [
    {
      text: "This course really helped me boost my career...",
      name: "John Doe",
      role: "Software Engineer",
      img: "/src/assets/images/images (2).jfif",
    },
    {
      text: "Amazing teachers and really well structured content.",
      name: "Jane Smith",
      role: "Project Manager",
      img: "/src/assets/images/images (2).jfif",
    },
    {
      text: "Flexible and practical training that suits my schedule.",
      name: "Michael Lee",
      role: "Business Analyst",
      img: "/src/assets/images/images (2).jfif",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000, 
    arrows: false,
  };

  return (
    <Box
      sx={{
        py: 10,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Image مغبشة */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: "url('/src/assets/images/download (2).jfif')", 
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(8px) brightness(0.6)", 
          zIndex: 1,
        }}
      />

      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.4)",
          zIndex: 2,
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", zIndex: 3 }}>
        <Slider {...settings}>
          {testimonials.map((t, i) => (
            <Box key={i} sx={{ textAlign: "center", px: 3 }}>
              <Avatar
                src={t.img}
                sx={{ width: 80, height: 80, mx: "auto", mb: 2 }}
              />
              <Typography
                variant="body1"
                sx={{
                  fontStyle: "italic",
                  mb: 2,
                  color: "#fff",
                  maxWidth: 700,
                  mx: "auto",
                }}
              >
                “{t.text}”
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold", color: "#fff" }}>
                {t.name}
              </Typography>
              <Typography variant="body2" sx={{ color: "#ddd" }}>
                {t.role}
              </Typography>
            </Box>
          ))}
        </Slider>
      </Box>
    </Box>
  );
}
  