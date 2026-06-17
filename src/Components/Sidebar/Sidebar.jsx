import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import HistoryIcon from "@mui/icons-material/History";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LogoutIcon from "@mui/icons-material/Logout";

export default function AccountSidebar({ value, onChange }) {
  const navigate = useNavigate();

  const handleNav = (key, path) => {
    onChange?.(key);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();

    navigate("/", { replace: true });

    // Optional: reload to clear app state completely
    window.location.reload();
  };

  return (
    <Box sx={{ width: 260, pr: 3 }}>
      <Typography
        sx={{
          fontFamily: "Playfair Display",
          color: "#470541",
          fontSize: 20,
          mb: 1,
        }}
      >
        My Account
      </Typography>

      <Typography
        sx={{
          color: "#6b2b4a",
          mb: 3,
          fontSize: 13,
        }}
      >
        Manage your profile and settings
      </Typography>

      <List component="nav">
        <ListItemButton
          selected={value === "profile"}
          onClick={() => handleNav("profile", "/account/profile")}
        >
          <ListItemIcon>
            <PersonIcon sx={{ color: "#470541" }} />
          </ListItemIcon>
          <ListItemText primary="Profile" />
        </ListItemButton>

        <ListItemButton
          selected={value === "security"}
          onClick={() => handleNav("security", "/account/security")}
        >
          <ListItemIcon>
            <LockOpenIcon sx={{ color: "#470541" }} />
          </ListItemIcon>
          <ListItemText primary="Security" />
        </ListItemButton>

        <ListItemButton
          selected={value === "orders"}
          onClick={() => handleNav("orders", "/account/orders")}
        >
          <ListItemIcon>
            <HistoryIcon sx={{ color: "#470541" }} />
          </ListItemIcon>
          <ListItemText primary="Order History" />
        </ListItemButton>

        <ListItemButton
          selected={value === "addresses"}
          onClick={() => handleNav("addresses", "/account/addresses")}
        >
          <ListItemIcon>
            <LocationOnOutlinedIcon sx={{ color: "#470541" }} />
          </ListItemIcon>
          <ListItemText primary="Addresses" />
        </ListItemButton>

        <ListItemButton
          selected={value === "notifications"}
          onClick={() => handleNav("notifications", "/account/notifications")}
        >
          <ListItemIcon>
            <NotificationsNoneIcon sx={{ color: "#470541" }} />
          </ListItemIcon>
          <ListItemText primary="Notifications" />
        </ListItemButton>
      </List>

      <Divider sx={{ my: 3 }} />

      <List>
        <ListItemButton onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon sx={{ color: "#c03a3a" }} />
          </ListItemIcon>

          <ListItemText
            primary={
              <Typography sx={{ color: "#c03a3a" }}>
                Sign Out
              </Typography>
            }
          />
        </ListItemButton>
      </List>
    </Box>
  );
}