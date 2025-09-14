import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  const links = ["Homepage", "Features", "Courses", "Teachers"];

  // detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // لو نزلت تحت 50px
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: scrolled ? "#00754b" : "transparent",
          boxShadow: scrolled ? "0 2px 10px rgba(0,0,0,0.2)" : "none",
          transition: "all 0.3s ease",
          px: { xs: 2, md: 4 },
        }}
      >
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          {/* Logo */}
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Shadows Into Light', cursive",
              fontSize: "28px",
              fontWeight: "bold",
              color: "white",
            }}
          >
            Education Center.
          </Typography>

          {/* Links (desktop) */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
            {links.map((link, idx) => (
              <Button
                key={idx}
                sx={{
                  color: "white",
                  fontWeight: link === "Homepage" ? "bold" : "normal",
                  backgroundColor:
                    link === "Homepage" ? "#00a859" : "transparent",
                  borderRadius: "6px",
                  px: 2,
                  "&:hover": {
                    backgroundColor:
                      link === "Homepage"
                        ? "#00a859"
                        : "rgba(255,255,255,0.1)",
                  },
                }}
              >
                {link.toUpperCase()}
              </Button>
            ))}
            <Button
              sx={{
                backgroundColor: "#00a859",
                color: "white",
                fontWeight: "bold",
                borderRadius: "6px",
                px: 2,
                ml: 2,
                "&:hover": { backgroundColor: "#008f47" },
              }}
            >
              LOGIN
            </Button>
          </Box>

          {/* Hamburger (mobile) */}
          <IconButton
            onClick={toggleDrawer(true)}
            sx={{ display: { xs: "block", md: "none" }, color: "white" }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer for mobile */}
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <Box
          sx={{ width: 250, p: 2, bgcolor: "#222", height: "100%" }}
          role="presentation"
          onClick={toggleDrawer(false)}
        >
          <List>
            {links.map((text, index) => (
              <ListItem button key={index}>
                <ListItemText
                  primary={text}
                  primaryTypographyProps={{ color: "white" }}
                />
              </ListItem>
            ))}
            <ListItem button>
              <ListItemText
                primary="LOGIN"
                primaryTypographyProps={{
                  color: "#00a859",
                  fontWeight: "bold",
                }}
              />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
