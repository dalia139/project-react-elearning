import { Box, Grid, Typography, Button } from "@mui/material";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";

export default function VideoSection() {
  return (
    <Box sx={{ py: 10, px: { xs: 2, md: 8 }, backgroundColor: "#fff" }}>
      <Grid
        container
        spacing={6}
        alignItems="center"
        justifyContent="space-between"
      >
        {/* Left Side */}
        <Grid item size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
              maxWidth: 500,
              ml: "auto", 
            }}
          >
            <OndemandVideoIcon sx={{ color: "#00a8cc", fontSize: 40, mr: 1 }} />
            <Typography variant="h5" sx={{ fontWeight: 500 }}>
              Our Video Training for <br />
              Microsoft products and technologies
            </Typography>
          </Box>

          <Typography
            variant="body1"
            sx={{
              color: "#666",
              mb: 3,
              lineHeight: 1.7,
              maxWidth: 500,
              ml: "auto",
            }}
          >
            Choosing our courses you’ll receive a full package of educational
            materials including lectures, video trainings, books and practical
            tasks that provide a proper learning process.
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#00a8cc",
              "&:hover": { backgroundColor: "#008ca8" },
              px: 3,
              py: 1,
              textTransform: "uppercase",
              fontWeight: "bold",
              ml: "auto",
              display: "block",
            }}
          >
            Browse Courses
          </Button>
        </Grid>

        {/* Right Side */}
        <Grid item size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              position: "relative",
              width: "100%",
              maxWidth: 500,
              mr: "auto", 
            }}
          >
            <img
              src="/src/assets/images/839-8390495_imac-psd-mockup-template-5imac-psd-mockup-nothing.png"
              alt="Video Training"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
            {/* Play Button Overlay */}
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                backgroundColor: "rgba(255,255,255,0.8)",
                borderRadius: "50%",
                width: 70,
                height: 70,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 0,
                  height: 0,
                  borderLeft: "20px solid #00a8cc",
                  borderTop: "12px solid transparent",
                  borderBottom: "12px solid transparent",
                  ml: "5px",
                }}
              />
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
