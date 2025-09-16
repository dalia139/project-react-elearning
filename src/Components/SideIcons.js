// SideIcons.js
import React, { useState } from "react";
import { Box, IconButton, Tooltip, Drawer, Typography } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

const SideIcons = () => {
  const [openDrawer, setOpenDrawer] = useState(null);

  const handleOpen = (type) => {
    setOpenDrawer(type);
  };

  const handleClose = () => {
    setOpenDrawer(null);
  };

  return (
    <>
      {/* الأيقونات اللي على الجنب */}
      <Box
        sx={{
          position: "fixed",
          top: { xs: "56px", md: "64px" }, // لازق بعد الناف بار
          right: 10,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          zIndex: 1200,
        }}
      >
        <Tooltip title="Cart" placement="left">
          <IconButton
            onClick={() => handleOpen("cart")}
            sx={{
              backgroundColor: "#00a859",
              color: "white",
              "&:hover": { backgroundColor: "#008f47" },
            }}
          >
            <ShoppingCartIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="Wishlist" placement="left">
          <IconButton
            onClick={() => handleOpen("wishlist")}
            sx={{
              backgroundColor: "#00a859",
              color: "white",
              "&:hover": { backgroundColor: "#008f47" },
            }}
          >
            <FavoriteIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="Orders" placement="left">
          <IconButton
            onClick={() => handleOpen("orders")}
            sx={{
              backgroundColor: "#00a859",
              color: "white",
              "&:hover": { backgroundColor: "#008f47" },
            }}
          >
            <ReceiptLongIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Drawer - Cart */}
      <Drawer anchor="right" open={openDrawer === "cart"} onClose={handleClose}>
        <Box sx={{ width: 300, p: 2 }}>
          <Typography variant="h6">Your Cart</Typography>
          {/* ✨ حط هنا اللوجيك بتاع الكارت */}
        </Box>
      </Drawer>

      {/* Drawer - Wishlist */}
      <Drawer
        anchor="right"
        open={openDrawer === "wishlist"}
        onClose={handleClose}
      >
        <Box sx={{ width: 300, p: 2 }}>
          <Typography variant="h6">Your Wishlist</Typography>
          {/* ✨ حط هنا اللوجيك بتاع الوش ليست */}
        </Box>
      </Drawer>

      {/* Drawer - Orders */}
      <Drawer
        anchor="right"
        open={openDrawer === "orders"}
        onClose={handleClose}
      >
        <Box sx={{ width: 300, p: 2 }}>
          <Typography variant="h6">Your Orders</Typography>
          {/* ✨ حط هنا اللوجيك بتاع الأوردرز */}
        </Box>
      </Drawer>
    </>
  );
};

export default SideIcons;
