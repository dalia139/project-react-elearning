import React, { useState } from "react";
import { Box, Button, Grid } from "@mui/material";

const CourseFilters = () => {
  const filters = [
    "All",
    "Language",
    "Marketing",
    "Medicine",
    "Computers",
    "Social",
  ];

  const [active, setActive] = useState("All");

  return (
    <Box sx={{ textAlign: "center", my: 4, px: 2, pt: { xs: 10, md: 12 } }}>
      {/* ↑ pt ده padding top عشان يبتدي المحتوى بعد Navbar */}
      <Grid container spacing={2} justifyContent="center">
        {filters.map((filter) => (
          <Grid item xs={12} sm={6} md={4} key={filter}>
            <Button
              fullWidth
              onClick={() => setActive(filter)}
              variant="contained"
              sx={{
                textTransform: "none",
                fontWeight: "bold",
                borderRadius: "20px",
                px: 3,
                py: 1,
                bgcolor: active === filter ? "#1dbb90" : "#1dbb90",
                color: "#fff",
                transition: "0.3s",
                "&:hover": {
                  bgcolor: "#f1c40f",
                  color: "#fff",
                },
              }}
            >
              {filter}
            </Button>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CourseFilters;
