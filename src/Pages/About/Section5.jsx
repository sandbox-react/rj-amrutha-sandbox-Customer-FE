
import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { getData } from "../../Axios/axios";

export default function MeetTheSpaceSection() {
    const [banner, setBanner] = useState(null);
    const fetchBanner = async () => {
        const response = await getData("/cms/banners/id/5");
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
        bgcolor: "#fff7f0",
        py: 8,
      }}
    >
      <Container maxWidth="lg" sx={{ fontFamily: "Georgia, serif" }}>
        {/* Top text row */}
        <Grid
          container
          alignItems="flex-start"
          justifyContent="space-between"
          sx={{ mb: 3 }}
        >
          <Grid size={{xs:12,md:6}}>
            <Typography
              sx={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: 11,
                letterSpacing: 3,
                textTransform: "uppercase",
                fontWeight: 600,
                color: "#c08a3e",
                mb: 0.5,
              }}
            >
              Atmosphere
            </Typography>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: 32,
                fontWeight: 700,
                color: "#2B0018",
              }}
            >
              Meet the Space
            </Typography>
          </Grid>

          <Grid size={{xs:12,md:6}} sx={{ mt: { xs: 1.5, md: 0 } }}>
            <Typography
              sx={{
                fontFamily: "Plus Jakarta Sans",
                fontSize: 12,
                lineHeight: "20px",
                color: "#524348",
                textAlign: { xs: "left", md: "right" },
              }}
            >
              “A modern interpretation of Amrutha halls.”
            </Typography>
          </Grid>
        </Grid>

        {/* Image (your image includes bottom text overlay) */}
        <Box
          sx={{
            width: "100%",
            overflow: "hidden",
            borderRadius: 1,
            boxShadow: 1,
          }}
        >
          <Box
            component="img"
            src={banner?.imageUrl || "/Images/About4.png"}
            alt="Meet the Space"
            sx={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}
