import React from "react";
import { Box, Grid, Typography, Container } from "@mui/material";

export default function SchoolsPartners() {
  const partners = [
    {
      logo: "https://education.themerex.net/wp-content/uploads/2014/10/partners_01.jpg",
    },
    {
      logo: "https://education.themerex.net/wp-content/uploads/2014/10/partners_02.jpg",
    },
    {
      logo: "https://education.themerex.net/wp-content/uploads/2014/10/partners_03.jpg",
    },
    {
      logo: "https://education.themerex.net/wp-content/uploads/2014/10/partners_04.jpg",
    },
    {
      logo: "https://education.themerex.net/wp-content/uploads/2014/10/partners_05.jpg",
    },
    {
      logo: "https://education.themerex.net/wp-content/uploads/2014/10/partners_06.jpg",
    },
  ];

  return (
    <Box sx={{ py: 8, textAlign: "center", bgcolor: "white" }}>
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 4, md: 8 } }}>
       

        <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
          Schools & Partners
        </Typography>

      
        <Typography
          variant="h6"
          color="text.secondary"
          mb={4}
          mt={3}
          sx={{ maxWidth: "1000px", mx: "auto" }}
        >
          We believe in offering the highest quality courses, created by schools
          and partners who share our commitment to excellence in teaching and
          learning, both online and in the classroom.
        </Typography>

  
        <Grid container spacing={12} justifyContent="center" alignItems="center">
          {partners.map((partner, index) => (
            <Grid
              item
              xs={6}
              sm={4}
              md={3}
              key={index}
              sx={{ display: "flex", justifyContent: "center", py: 4 }}
            >
              <Box
                component="img"
                src={partner.logo}
                alt={`Partner ${index + 1}}
                sx={{
                  maxWidth: "300px",
                  height: "auto",
                  mx: "auto",
                  display: "block",
                }`}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}