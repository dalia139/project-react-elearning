import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import ComputerIcon from "@mui/icons-material/Computer";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import PublicIcon from "@mui/icons-material/Public";

const features = [
  {
    icon: <ComputerIcon sx={{ fontSize: 60, color: "#00a859" }} />,
    title: "Take computer science courses",
    subtitle: "with personalized support",
  },
  {
    icon: <RocketLaunchIcon sx={{ fontSize: 60, color: "#00a859" }} />,
    title: "Build cool projects",
    subtitle: "to showcase your skills",
  },
  {
    icon: <PublicIcon sx={{ fontSize: 60, color: "#00a859" }} />,
    title: "Earn certificates",
    subtitle: "recognized by Industry",
  },
];

const FeaturesSection = () => {
  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 8 }, textAlign: "center", backgroundColor: "white" }}>
      <Grid container spacing={6} justifyContent="center">
        {features.map((feature, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Box>
              {feature.icon}
              <Typography
                variant="h6"
                sx={{ mt: 2, fontWeight: "bold", color: "#333" }}
              >
                {feature.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "gray" }}>
                {feature.subtitle}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default FeaturesSection;
