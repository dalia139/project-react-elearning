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
  InputBase,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/home" || location.pathname === "/";

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  const links = [
    { name: "Homepage", path: "/home" },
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
          backgroundImage:
            isHome && !scrolled
              ? "none"
              : "url('/src/assets/images/istockphoto-484715057-612x612.jpg')",
          backgroundColor: isHome && !scrolled ? "transparent" : "transparent",
          backgroundSize: "cover",
          backgroundPosition: "center",
          boxShadow: scrolled || !isHome ? "0 2px 10px rgba(0,0,0,0.2)" : "none",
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

          {/* Links - Desktop */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3, alignItems: "center" }}>
            {links.map((link, idx) => (
              <Button
                key={idx}
                component={Link}
                to={link.path}
                sx={{
                  color: "white",
                  fontWeight: link.name === "Homepage" ? "bold" : "normal",
                  backgroundColor:
                    link.name === "Homepage" ? "rgba(0,168,89,0.7)" : "transparent",
                  borderRadius: "6px",
                  px: 2,
                  "&:hover": {
                    backgroundColor:
                      link.name === "Homepage"
                        ? "rgba(0,168,89,0.7)"
                        : "rgba(255,255,255,0.1)",
                  },
                }}
              >
                {link.name.toUpperCase()}
              </Button>
            ))}

            {/* Search Icon / Bar */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {showSearch ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "white",
                    borderRadius: "6px",
                    px: 1,
                    width: { xs: "150px", sm: "250px", md: "300px" },
                    transition: "width 0.3s ease",
                  }}
                >
                  <InputBase placeholder="Search..." sx={{ flex: 1 }} autoFocus />
                  <IconButton onClick={() => setShowSearch(false)}>
                    <CloseIcon />
                  </IconButton>
                </Box>
              ) : (
                <IconButton onClick={() => setShowSearch(true)} sx={{ color: "white" }}>
                  <SearchIcon />
                </IconButton>
              )}
            </Box>

            {/* Login Button */}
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

          {/* Mobile Menu Icon */}
          <IconButton
            onClick={toggleDrawer(true)}
            sx={{ display: { xs: "block", md: "none" }, color: "white" }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer - Mobile */}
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
              {/* Search for mobile */}
        <ListItem>
          <InputBase
            placeholder="Search..."
            sx={{
              bgcolor: "white",
              px: 1,
              borderRadius: "6px",
              width: "100%",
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
