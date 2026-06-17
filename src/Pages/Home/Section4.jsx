

import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Typography, Stack, Button, Divider } from "@mui/material";
import { getData } from "../../Axios/axios";
import LocalDiningIcon from "@mui/icons-material/LocalDining";

const Feature = ({ title, text }) => (
    <Box sx={{ textAlign: "center", px: 2 }}>
        <LocalDiningIcon sx={{ color: "#470541", fontSize: 36, mb: 1 }} />
        <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 700 }}>{title}</Typography>
        <Typography sx={{ color: "#6b6375", fontSize: 13 }}>{text}</Typography>
    </Box>
);



export default function TiffinQuickOrder() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await getData("/products/all");
                const data = Array.isArray(res) ? res : res?.data || [];
                const breakfast = data.filter((p) => p.mealType === "breakfast" && p.isActive);
                setItems(breakfast.slice(0, 1));
            } catch (e) {
                console.error(e);
            }
        };
        fetch();
    }, []);

    return (
        <Box
            component="section"
            sx={{
                width: "100vw",
                position: "relative",
                left: "50%",
                right: "50%",
                marginLeft: "-50vw",
                marginRight: "-50vw",
                boxSizing: "border-box",
                // same background as before so it visually continues
                bgcolor: "#fff",
                py: 4,
                overflow: "hidden",
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={3} alignItems="stretch">


                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ display: "flex", height: 400 }}>
                            <Box sx={{ bgcolor: "#470541", color: "#fff", p: 4, flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                <Box>
                                    <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 700, fontSize: 36, mb: 1 }}>Tiffin Quick-Order</Typography>
                                    <Box sx={{ width: 80, height: 4, bgcolor: "#FFD166", mb: 2 }} />
                                    <Typography sx={{ color: "rgba(255,255,255,0.9)", mb: 3, textAlign: "left" }}>
                                        In a rush? Pick our most popular pre-curated heritage boxes for a fast, delicious, and high-quality meal on the go.
                                    </Typography>

                                    <Box sx={{ display: "grid", gap: 2, mb: 3 }}>
                                        {items.map((p) => (
                                            <Box key={p.id} sx={{ border: "1px solid rgba(255,209,102,0.12)", p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                                <Box>
                                                    <Typography sx={{ fontWeight: 700 }}>{p.name}</Typography>
                                                    <Typography sx={{ color: "rgba(255,255,255,0.85)", fontSize: 13, textAlign: "left" }}>{p.description}</Typography>
                                                </Box>
                                                <Typography sx={{ fontWeight: 700 }}>${Number(p.basePrice).toFixed(0)}</Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </Box>

                                <Button fullWidth sx={{ mt: 1, background: "#FFD166", color: "#2b0a2a", py: 1.5, fontWeight: 700 }}>
                                    Order Now
                                </Button>
                            </Box>
                        </Box>
                    </Grid>


                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ display: "flex", height: 400 }}>
                            <Box sx={{ position: "relative", flex: 1 }}>
                                <Box
                                    component="img"
                                    src="/Images/home2.svg"
                                    alt="special"
                                    sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                                />

                                {/* overlay */}
                                <Box sx={{
                                    position: "absolute",
                                    inset: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    pointerEvents: "none",
                                }}>
                                    <Box sx={{ width: "70%", bgcolor: "rgba(71,5,65,0.75)", color: "#fff", p: 3, pointerEvents: "auto" }}>
                                        <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 700, fontSize: 28 }}>Today's Amrutha Special</Typography>
                                        <Box sx={{ width: 80, height: 3, bgcolor: "#FFD166", my: 1 }} />
                                        <Typography sx={{ color: "rgba(255,255,255,0.95)", mb: 1 }}>
                                            Chef's Signature
                                        </Typography>
                                        <Typography sx={{ color: "rgba(255,255,255,0.95)", fontSize: 14 }}>
                                            "Authentic Neer Dosa with spicy Vegetable Sagoo, made with freshly ground coastal spices."
                                        </Typography>
                                        <Typography sx={{ fontWeight: 700, mt: 2 }}>$2</Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>




                </Grid>

                <Box sx={{ mt: 4 }}>
                    <Grid container spacing={2} justifyContent="center">
                        <Grid size={{ xs: 6, md: 2.4 }}><Feature title="Traditional Recipes" text="Authentic flavors passed down through generations." /></Grid>
                        <Grid size={{ xs: 6, md: 2.4 }}><Feature title="Rapid Dining" text="Designed for busy lives without losing the soul of food." /></Grid>
                        <Grid size={{ xs: 6, md: 2.4 }}><Feature title="Heritage Space" text="Communal dining in a sophisticated setting." /></Grid>
                        <Grid size={{ xs: 6, md: 2.4 }}><Feature title="Purity Guaranteed" text="Fresh ingredients, zero compromise on hygiene." /></Grid>
                        <Grid size={{ xs: 6, md: 2.4 }}><Feature title="Daily Specials" text="Rotating menus to keep your palate inspired." /></Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
}







