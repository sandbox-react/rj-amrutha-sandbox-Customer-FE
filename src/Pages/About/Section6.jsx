import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import { getData } from "../../Axios/axios";

const currency = (v) => `$${Number(v || 0).toFixed(2)}`;

export default function AmruthaClassicsSection() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const loadTopSelling = async () => {
      try {
        const res = await getData("/products-extra/top-selling");
        const payload = res?.data ?? res;

        const list = Array.isArray(payload) ? payload : payload?.data ?? [];

        // IMPORTANT FIX: take top 3 and extract product
        const top3Products = list
          .slice(0, 3)
          .map((item) => item.product) // 👈 key fix
          .filter(Boolean);

        setItems(top3Products);
      } catch (e) {
        console.error(e);
        setItems([]);
      }
    };

    loadTopSelling();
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
        {/* Heading */}
        <Typography
          sx={{
            fontFamily: "Playfair Display",
            fontWeight: 700,
            fontSize: 24,
            color: "#470541",
            textAlign: "center",
            mb: 4,
          }}
        >
          Amrutha Classics
        </Typography>

        {items.map((item, index) => (
          <Grid
            key={item.id || index}
            container
            sx={{
              mb: index === items.length - 1 ? 4 : 2,
              borderBottom: "1px solid #f0e7db",
              pb: 1.5,
            }}
          >
            <Grid size={{ xs: 9 }}>
              <Typography
                sx={{
                  fontFamily: "Playfair Display",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#2B0018",
                }}
              >
                {item.name}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: 14,
                  color: "#524348",
                }}
              >
                {item.description}
              </Typography>
            </Grid>

            <Grid size={{ xs: 3 }}>
              <Typography
                sx={{
                  fontFamily: "Playfair Display",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#470541",
                  textAlign: "right",
                }}
              >
                {currency(item.totalPrice || item.basePrice)}
              </Typography>
            </Grid>
          </Grid>
        ))}

        {/* Button */}
        <Box sx={{ textAlign: "center" }}>
          <Button
            variant="outlined"
            sx={{
              borderColor: "#470541",
              color: "#470541",
              borderRadius: 0,
              px: 4,
              py: 1,
              fontSize: 12,
              letterSpacing: 1,
            }}
          >
            VIEW FULL MENU
          </Button>
        </Box>
      </Container>
    </Box>
  );
}