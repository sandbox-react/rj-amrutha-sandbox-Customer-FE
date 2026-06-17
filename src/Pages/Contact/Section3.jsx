import React from "react";
import { Box, Typography, Button } from "@mui/material";

export default function BulkAndCatering({ onSelectSubject }) {
  return (
    <Box
      sx={{
        width: "100vw",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        bgcolor: "#fdf7f2",
        py: 5,
      }}
    >
      <Box
        sx={{
          maxWidth: "100%",
          px: { xs: 2, sm: 4, md: 8 },
          fontFamily: "Georgia, serif",
        }}
      >
        <Box
          sx={{
            border: "1px solid #f0e7db",
            bgcolor: "#F0EDED",
            p: { xs: 3, md: 8 },
            textAlign: "center",
            position: "relative",
            width: "100%",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Playfair Display",
              fontWeight: 700,
              fontSize: "40px",
              lineHeight: "48px",
              letterSpacing: "0px",
              textAlign: "center",
              verticalAlign: "middle",
              color: "#2B0018",
              mb: 1,
            }}
          >
            Bulk &amp; Catering
          </Typography>

          <Typography
            sx={{
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 400,
              fontSize: "18px",
              lineHeight: "28px",
              letterSpacing: "0px",
              textAlign: "center",
              verticalAlign: "middle",
              color: "#524348",
              maxWidth: 560,
              mx: "auto",
              mb: 3,
            }}
          >
            Host your next celebration with the royal taste of Amrutha. From
            corporate gifting to bespoke wedding menus, we curate experiences
            that linger on the palate.
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
              mt: 1,
            }}
          >
            <Button
              variant="contained"
              sx={{
                bgcolor: "#470541",
                "&:hover": { bgcolor: "#3b1636" },
                borderRadius: 0,
                px: 3,
                py: 1,
                fontSize: 12,
                letterSpacing: 1,
              }}
              onClick={() => onSelectSubject && onSelectSubject("Corporate Gifting")}
            >
              CORPORATE GIFTING
            </Button>

            <Button
              variant="outlined"
              sx={{
                borderColor: "#e0c8c8",
                color: "#470541",
                borderRadius: 0,
                px: 3,
                py: 1,
                fontSize: 12,
                letterSpacing: 1,
                bgcolor: "#f9f3ef",
              }}
              onClick={() => onSelectSubject && onSelectSubject("Event Catering")}
            >
              EVENT CATERING
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
