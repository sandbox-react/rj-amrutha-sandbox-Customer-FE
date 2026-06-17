import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { getData } from "../../Axios/axios";

export default function CraftingExperienceSection() {

  const [banner, setBanner] = useState(null);
  const fetchBanner = async () => {
    const response = await getData("/cms/banners/id/4");
    console.log(response);

    if (response?.success) {
      setBanner(response.data);
    }
  };

  useEffect(() => {
    fetchBanner();
  }, []);

  return (
    <Box
      sx={{
        width: "100vw",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        bgcolor: "#4A0E2E",
        py: 10,
      }}
    >
      <Container maxWidth="lg" sx={{ fontFamily: "Georgia, serif" }}>
        <Grid container spacing={6} alignItems="center">
          {/* Left: Text */}


          {/* Right: Image – you will add your image path here */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                width: "100%",
                maxHeight: 360,
                overflow: "hidden",
                borderRadius: 1,
              }}
            >
              <Box
                component="img"
                src={banner?.imageUrl || "/Images/About3.svg"} // replace with your image
                alt="Crafting the Experience"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              sx={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: 11,
                letterSpacing: 3,
                textTransform: "uppercase",
                fontWeight: 600,
                color: "#c08a3e",
                mb: 1.5,
              }}
            >
              The Craft
            </Typography>

            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: "40px",
                fontWeight: 700,
                lineHeight: "48px",
                letterSpacing: "0px",
                color: "#FFD8E5",
                verticalAlign: "middle",
                mb: 2,
              }}
            >
              Crafting the Experience
            </Typography>
            <Typography
              sx={{
                fontFamily: "Plus Jakarta Sans",
                fontWeight: 400,
                fontSize: "18px",
                lineHeight: "29.25px",
                letterSpacing: "0px",
                color: "#FFB0CF",
                verticalAlign: "middle",
                mb: 3,
              }}
            >
              The Amrutha Thali is our signature canvas. Each element—from the
              house-ground sambar to the hand-tempered chutneys—is curated to
              provide a balanced, royal meal in minutes.
            </Typography>

            {/* Bullet 1 */}
            <Box sx={{ display: "flex", alignItems: "flex-start", mb: 1.5 }}>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: "#c08a3e",
                  mt: "7px",
                  mr: 1.5,
                  flexShrink: 0,
                }}
              />
              <Box>
                <Typography
                  sx={{
                    fontFamily: "Plus Jakarta Sans",
                    fontWeight: 600,
                    fontSize: "14px",
                    lineHeight: "20px",
                    letterSpacing: "0.7px",
                    textTransform: "uppercase",
                    verticalAlign: "middle",
                    color: "#FFD8E5",
                  }}
                >
                  Brass &amp; Steel
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Plus Jakarta Sans",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                    letterSpacing: "0px",
                    verticalAlign: "middle",
                    color: "#FFB0CF",
                  }}
                >
                  Served in traditional katoris for optimal temperature and
                  authentic flavor preservation.
                </Typography>
              </Box>
            </Box>

            {/* Bullet 2 */}
            <Box sx={{ display: "flex", alignItems: "flex-start" }}>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: "#c08a3e",
                  mt: "7px",
                  mr: 1.5,
                  flexShrink: 0,
                }}
              />
              <Box>
                <Typography
                  sx={{
                    fontFamily: "Plus Jakarta Sans",
                    fontWeight: 600,
                    fontSize: "14px",
                    lineHeight: "20px",
                    letterSpacing: "0.7px",
                    textTransform: "uppercase",
                    verticalAlign: "middle",
                    color: "#FFD8E5",
                  }}
                >
                  Gourmet Curation
                </Typography>
                <Typography
                   sx={{
                    fontFamily: "Plus Jakarta Sans",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                    letterSpacing: "0px",
                    verticalAlign: "middle",
                    color: "#FFB0CF",
                  }}
                >
                  Chef‑selected pairings that rotate daily to ensure freshness
                  and variety.
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
