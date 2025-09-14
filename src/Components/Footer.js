import { Box, Grid, Typography, IconButton, SvgIcon } from "@mui/material";
import { Facebook, Twitter, Instagram } from "@mui/icons-material";

function BehanceIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path d="M10.4,10.9c0.9-0.4,1.4-1.1,1.4-2.2c0-2-1.5-3-4.5-3H2v10.6h5.6c3.2,0,4.8-1.1,4.8-3.4 C12.4,12.1,11.7,11.3,10.4,10.9z M4.8,7.4h2.2c1.2,0,1.8,0.4,1.8,1.3c0,0.9-0.6,1.4-1.8,1.4H4.8V7.4z M7.4,13.6H4.8v-2.7h2.5 c1.3,0,1.9,0.5,1.9,1.4C9.2,13.1,8.6,13.6,7.4,13.6z M19.5,7.1c-2.8,0-4.6,1.8-4.6,4.5c0,2.7,1.7,4.5,4.6,4.5 c1.9,0,3.3-0.8,4.1-2.3l-2-1c-0.4,0.8-1.1,1.2-2.1,1.2c-1.1,0-1.8-0.5-2-1.5h6.2c0-0.2,0-0.4,0-0.6C23.6,9.2,22.1,7.1,19.5,7.1z M17.5,10.8c0.2-0.9,0.9-1.4,2-1.4c1,0,1.7,0.5,1.9,1.4H17.5z M16.2,5.2h4.9v1.2h-4.9V5.2z" />
    </SvgIcon>
  );
}

export default function Footer() {
  return (
    <>
    <Box sx={{ backgroundColor: "#2d2d2d", color: "#ccc", py: 6 }}>
      <Grid container spacing={4} justifyContent="center" textAlign="center">
        {/* Logo */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontFamily: "'Covered By Your Grace', cursive",
              color: "#fff",
            }}
          >
            Education Center.
          </Typography>
        </Grid>

        {/* Address */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2">San Francisco, CA 94102, US</Typography>
          <Typography variant="body2">1234 Some St</Typography>
        </Grid>

        {/* Contact */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2">Phone: 800 123 4567</Typography>
          <Typography variant="body2">E-mail: user@example.com</Typography>
        </Grid>
      </Grid>

      {/* Social Icons */}
      <Box sx={{ mt: 4, textAlign: "center" }}>
        <IconButton>
          <Facebook sx={{ color: "#3b5998", fontSize: 32 }} />
        </IconButton>
        <IconButton>
          <Twitter sx={{ color: "#55acee", fontSize: 32 }} />
        </IconButton>
        <IconButton>
          <Instagram sx={{ color: "#e1306c", fontSize: 32 }} />
        </IconButton>
        <IconButton>
          <BehanceIcon sx={{ color: "#1769ff", fontSize: 32 }} />
        </IconButton>
      </Box>
     
    </Box>
     <Box
            sx={{
                backgroundColor: "#ffffffff",
                textAlign: "center",
                py: 2,
               
                mb:0,
            }}
            >
            <Typography variant="body2" sx={{ color: "#999" }}>
                © 2024 Education Center. All rights reserved. | Privacy Policy
            </Typography>
        </Box>

    </>
    
  );
}
