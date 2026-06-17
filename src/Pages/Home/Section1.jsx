import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Typography, Stack, Button } from "@mui/material";
import { getData } from "../../Axios/axios";
import { useNavigate } from "react-router-dom";

const heroTitleStyle = {
    fontFamily: "Aleo, serif",
    fontWeight: 700,
    fontStyle: "bold",
    fontSize: "47px",
    lineHeight: "20px",
    letterSpacing: "0px",
    verticalAlign: "middle",
    color: "#FFFFFF",
};

const heroSubtitleStyle = {
    fontFamily: "Aleo, serif",
    fontWeight: 700,
    fontStyle: "bold",
    fontSize: "22px",
    lineHeight: "31px",
    letterSpacing: "0px",
    color: "rgba(255,255,255,0.95)",
    textAlign: "left",
};

const badgeStyle = {
    display: "inline-block",
    background: "#FFD166",
    color: "#2b0a2a",
    borderRadius: 20,
    padding: "6px 14px",
    fontFamily: "Aleo, serif",
    fontWeight: 600,
    fontSize: 13,
};

const Hero = () => {
    const [bannerData, setBannerData] = useState(null);
    const [pageData, setPageData] = useState(null);
    const navigate = useNavigate();

    const fetchBanner = async () => {
        const response = await getData("/cms/banners/title/home");
        console.log(response);

        if (response?.success) {
            setBannerData(response.data);
        }
    };

    const fetchHomeData = async () => {
        const response = await getData("/cms/pages/title/home");
        console.log(response);

        if (response?.success) {
            setPageData(response.data);
        }
    };

    useEffect(() => {
        fetchBanner();
        fetchHomeData();
    }, []);

    return (
        <Box
            component="section"
            sx={{
                position: "relative",
                left: "50%",
                right: "50%",
                marginLeft: "-50vw",
                marginRight: "-50vw",
                width: "100vw",
                minHeight: { xs: 420, md: "100vh" },
                backgroundImage: `url(${bannerData?.imageUrl || "/Images/home.svg"})`,
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
                display: "flex",
                alignItems: "center",
                color: "#fff",
                overflowX: "hidden",
                boxSizing: "border-box",
            }}
        >
            {/* dark overlay */}
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "linear-gradient(90deg, rgba(7,4,7,0.72) 0%, rgba(7,4,7,0.35) 35%, rgba(7,4,7,0.2) 100%)",
                }}
            />

            <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
                <Grid container>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack
                            spacing={2}
                            sx={{
                                maxWidth: 620,
                                pt: { xs: 6, md: 10 },
                                pb: { xs: 6, md: 0 },
                                alignItems: "flex-start",
                            }}
                        >
                            <Box sx={{ display: "inline-block" }}>
                                <Box sx={badgeStyle}>
                                    Crafted with Royal Tradition
                                </Box>
                            </Box>

                            <Typography component="h1" sx={heroTitleStyle}>
                                Divine Taste in Every Bite
                            </Typography>

                            <Typography component="p" sx={heroSubtitleStyle}>
                                {pageData?.content ||
                                    "Experience the essence of Indian heritage through our curated selection of artisanal sweets and authentic savories, made with love and time-honored recipes."}
                            </Typography>

                            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                                <Button
                                    variant="contained"
                                    sx={{
                                        background: "#470541",
                                        color: "#fff",
                                        textTransform: "none",
                                        borderRadius: 2,
                                        px: 3,
                                        py: 1.2,
                                        fontFamily: "Aleo, serif",
                                        fontWeight: 700,
                                        "&:hover": {
                                            background: "#3a0338",
                                        },
                                    }}
                                    onClick={() => navigate("/indian-food-items")}
                                >
                                    SHOP NOW
                                </Button>

                                <Button
                                    variant="outlined"
                                    sx={{
                                        borderColor: "#FFD166",
                                        color: "#FFD166",
                                        textTransform: "none",
                                        borderRadius: 2,
                                        px: 3,
                                        py: 1.2,
                                        fontFamily: "Aleo, serif",
                                        fontWeight: 700,
                                        "&:hover": {
                                            borderColor: "#ffd166",
                                            background: "rgba(255,209,102,0.06)",
                                        },
                                    }}
                                    onClick={() => navigate("/indian-food-items")}
                                >   
                                    EXPLORE MENU
                                </Button>
                            </Stack>
                        </Stack>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }} />
                </Grid>
            </Container>
        </Box>
    );
};

export default Hero;