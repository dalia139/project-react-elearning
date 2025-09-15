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
import { Link } from "react-router-dom"; 

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  const links = [
    { name: "Homepage", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Courses", path: "/courses" },
    { name: "Teachers", path: "/teachers" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); 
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

          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
            {links.map((link, idx) => (
              <Button
                key={idx}
                component={Link} 
                to={link.path}
                sx={{
                  color: "white",
                  fontWeight: link.name === "Homepage" ? "bold" : "normal",
                  backgroundColor:
                    link.name === "Homepage" ? "#00a859" : "transparent",
                  borderRadius: "6px",
                  px: 2,
                  "&:hover": {
                    backgroundColor:
                      link.name === "Homepage"
                        ? "#00a859"
                        : "rgba(255,255,255,0.1)",
                  },
                }}
              >
                {link.name.toUpperCase()}
              </Button>
            ))}
            <Button
              component={Link}
              to="/login"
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

          <IconButton
            onClick={toggleDrawer(true)}
            sx={{ display: { xs: "block", md: "none" }, color: "white" }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <Box
          sx={{ width: 250, p: 2, bgcolor: "#222", height: "100%" }}
          role="presentation"
          onClick={toggleDrawer(false)}
        >
          <List>
            {links.map((link, index) => (
              <ListItem button component={Link} to={link.path} key={index}>
                <ListItemText
                  primary={link.name}
                  primaryTypographyProps={{ color: "white" }}
                />
              </ListItem>
            ))}
            <ListItem button component={Link} to="/login">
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
