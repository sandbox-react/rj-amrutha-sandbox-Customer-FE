
import React from "react";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import RoomOutlinedIcon from "@mui/icons-material/RoomOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

const footerBg = "#470541";
const textMuted = "#FFE088"; // gold for links/support/connect
const whiteText = "#FFFFFF";
const subtleBorder = "rgba(214,193,199,0.2)";

const footerFont = {
  fontFamily: "Aleo, serif",
};

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: footerBg, color: whiteText, pt: 6, pb: 3 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* KEEP GRID SIZE PROPS EXACT */}
          <Grid size={{ xs: 12, md: 4 }}>
            {/* logo above text, centered visually but content left-aligned under logo */}
            <Stack direction="column" spacing={1} alignItems="center">
              <Box
                component="img"
                src="/Images/logo.svg"
                alt="logo"
                sx={{
                  width: "113px",
                  height: "114px",
                  objectFit: "cover",
                  opacity: 1,
                  transform: "rotate(0deg)",
                }}
              />
              <Box sx={{ textAlign: "left", maxWidth: 260 }}>
                <Typography sx={{ ...footerFont, fontWeight: 600, fontSize: 16, mb: 1, color: whiteText }}>
                  Amrutha
                </Typography>
                <Typography sx={{ color: whiteText, fontSize: 14, lineHeight: "20px" }}>
                  Redefining the heritage tiffin room for the gourmet traveler. Authentic taste, modern service.
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 2 }}>
            <Typography sx={{ ...footerFont, fontWeight: 600, fontSize: 14, mb: 2, color: textMuted }}>
              QUICK LINKS
            </Typography>
            <Stack spacing={1} alignItems="flex-start">
              <Typography sx={{ color: textMuted, opacity: 0.9 }}>Indian Food Items</Typography>
              <Typography sx={{ color: textMuted, opacity: 0.9 }}>Indian Snacks</Typography>
              <Typography sx={{ color: textMuted, opacity: 0.9 }}>Indian Sweets</Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 2 }}>
            <Typography sx={{ ...footerFont, fontWeight: 600, fontSize: 14, mb: 2, color: textMuted }}>
              SUPPORT
            </Typography>
            <Stack spacing={1} alignItems="flex-start">
              <Typography sx={{ color: textMuted, opacity: 0.9 }}>About us</Typography>
              <Typography sx={{ color: textMuted, opacity: 0.9 }}>Contact</Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              sx={{
                ...footerFont,
                fontWeight: 600,
                fontSize: 14,
                mb: 2,
                color: textMuted,
                textAlign: "left",
              }}
            >
              CONNECT
            </Typography>

            <Stack spacing={1.6} alignItems="flex-start">

              {/* Address */}
              <Stack direction="row" spacing={1.2} alignItems="flex-start" sx={{ width: "100%" }}>
                <Box
                  sx={{
                    width: 18,
                    height: 18,
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "flex-start",
                    color: textMuted,
                    mt: "3px",
                  }}
                >
                  <RoomOutlinedIcon fontSize="small" />
                </Box>

                <Typography
                  sx={{
                    color: textMuted,
                    fontSize: 14,
                    textAlign: "left",
                    lineHeight: "20px",
                  }}
                >
                  8720 Baltimore National Pike, <br />
                  Ellicott City, MD 21042
                </Typography>
              </Stack>

              {/* Email */}
              <Stack direction="row" spacing={1.2} alignItems="center" sx={{ width: "100%" }}>
                <EmailOutlinedIcon sx={{ color: textMuted }} fontSize="small" />

                <Typography
                  sx={{
                    color: textMuted,
                    fontSize: 14,
                    textAlign: "left",
                    lineHeight: "20px",
                  }}
                >
                  contact@amruthabistro.com
                </Typography>
              </Stack>

              {/* Phone */}
              <Stack direction="row" spacing={1.2} alignItems="center" sx={{ width: "100%" }}>
                <PhoneOutlinedIcon sx={{ color: textMuted }} fontSize="small" />

                <Typography
                  sx={{
                    color: textMuted,
                    fontSize: 14,
                    textAlign: "left",
                    lineHeight: "20px",
                  }}
                >
                  +1-443-251-9453
                </Typography>
              </Stack>

            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ borderTop: `1px solid ${subtleBorder}`, mt: 4, pt: 2 }}>
          <Typography sx={{ textAlign: "center", color: whiteText, fontSize: 13, ...footerFont }}>
            © {new Date().getFullYear()} Amrutha Bistro. All Rights Reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;