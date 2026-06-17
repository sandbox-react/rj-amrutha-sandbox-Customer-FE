import React from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

export default function FastFreshRoyallyAuthentic() {
  const cards = [
    {
      title: "Gourmet Speed",
      description:
        "We value your time. Our streamlined cafeteria model delivers premium South Indian cuisine without the wait.",
      image: "/Images/gourmet-speed.svg",
    },
    {
      title: "Pure Sourcing",
      description:
        "Using only cold-pressed oils, heirloom grains, and spices sourced directly from the Deccan plateau.",
      image: "/Images/pure-sourcing.svg",
    },
    {
      title: "Royally Humble",
      description:
        "An atmosphere that feels like a palace but acts like a home. Luxury dining, demystified.",
      image: "/Images/royally-humble.svg",
    },
  ];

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
        py: { xs: 6, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        {/* Section Heading */}
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            sx={{
              fontFamily: "Plus Jakarta Sans",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#c08a3e",
              mb: 1,
            }}
          >
            Our Philosophy
          </Typography>

          <Typography
            sx={{
              fontFamily: "Playfair Display",
              fontSize: { xs: "30px", md: "36px" },
              fontWeight: 700,
              color: "#2B0018",
            }}
          >
            Fast, Fresh, &amp; Royally Authentic
          </Typography>
        </Box>

        {/* Cards */}
        <Grid container spacing={3} alignItems="stretch">
          {cards.map((card) => (
            <Grid
              key={card.title}
              size={{ xs: 12, md: 4 }}
              sx={{ display: "flex" }}
            >
              <Paper
                variant="outlined"
                sx={{
                  borderColor: "#f0e7db",
                  bgcolor: "#ffffff",
                  px: 4,
                  py: 4,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "center",
                  borderRadius: 2,
                }}
              >
                {/* Image Area */}
                <Box
                  sx={{
                    height: 72,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                  }}
                >
                  <Box
                    component="img"
                    src={card.image}
                    alt={card.title}
                    sx={{
                      maxWidth: 56,
                      maxHeight: 56,
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* Title */}
                <Typography
                  sx={{
                    fontFamily: "Playfair Display",
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#2B0018",
                    mb: 1.5,
                  }}
                >
                  {card.title}
                </Typography>

                {/* Description */}
                <Typography
                  sx={{
                    fontFamily: "Plus Jakarta Sans",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "26px",
                    letterSpacing: "0px",
                    color: "#524348",
                    flexGrow: 1,
                  }}
                >
                  {card.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}