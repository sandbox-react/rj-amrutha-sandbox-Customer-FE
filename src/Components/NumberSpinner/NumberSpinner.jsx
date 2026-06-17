import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

export default function NumberSpinner({
  value = 1,
  onChange,
  min = 1,
  max = 999,
}) {
  const handleDecrease = () => {
    onChange?.(Math.max(min, value - 1));
  };

  const handleIncrease = () => {
    onChange?.(Math.min(max, value + 1));
  };

  return (
    <Box
      sx={{
        width: "137px",
        height: "45px",
        border: "1px solid #470541",
        borderRadius: "4px",
        px: "13px",
        py: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      <IconButton
        onClick={handleDecrease}
        disableRipple
        sx={{
          p: 0,
          width: 20,
          height: 20,
          color: "#470541",
        }}
      >
        <RemoveIcon sx={{ fontSize: 18 }} />
      </IconButton>

      <Typography
        sx={{
          fontFamily: "Plus Jakarta Sans",
          fontWeight: 600,
          fontSize: "16px",
          lineHeight: "20px",
          color: "#524348",
        }}
      >
        {value}
      </Typography>

      <IconButton
        onClick={handleIncrease}
        disableRipple
        sx={{
          p: 0,
          width: 20,
          height: 20,
          color: "#470541",
        }}
      >
        <AddIcon sx={{ fontSize: 18 }} />
      </IconButton>
    </Box>
  );
}