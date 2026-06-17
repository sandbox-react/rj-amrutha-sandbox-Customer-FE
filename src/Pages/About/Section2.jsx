import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { getData } from "../../Axios/axios";

export default function TiffinTraditionSection() {
    const [banner, setBanner] = useState(null);
    const [content, setContent] = useState(null);
    const fetchBanner = async () => {
        const response = await getData("/cms/banners/id/3");
        console.log(response);

        if (response?.success) {
            setBanner(response.data);
        }
    };

    const fetchContent = async () => {
        const response = await getData("/cms/pages/id/2")
        console.log(response);
        if (response?.success) {
            setContent(response.data);
        }
    }


    useEffect(() => {
        fetchBanner();
        fetchContent();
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
                py: 10,
            }}
        >
            {/* inner container for content alignment */}
            <Box
                sx={{
                    maxWidth: "1200px",
                    mx: "auto",
                    px: { xs: 2, md: 4 },
                    fontFamily: "Georgia, serif",
                }}
            >
                <Grid container spacing={6} alignItems="center">

                    {/* Left */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography
                            sx={{
                                fontFamily: "Plus Jakarta Sans",
                                fontSize: 11,
                                letterSpacing: 3,
                                textTransform: "uppercase",
                                color: "#c08a3e",
                                mb: 1.5,
                            }}
                        >
                            The Roots
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "Playfair Display",
                                fontSize: 32,
                                fontWeight: 700,
                                color: "#2B0018",
                                mb: 2,
                            }}
                        >
                            The Tiffin Tradition
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "Plus Jakarta Sans",
                                fontWeight: 400,
                                fontStyle: "normal",
                                fontSize: 16,
                                lineHeight: "26px",
                                letterSpacing: 0,
                                color: "#524348",
                                mb: 2,
                                whiteSpace: "pre-line", // IMPORTANT for \n formatting
                            }}
                        >
                            {content?.content?.split("\n")[0]}
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "Plus Jakarta Sans",
                                fontWeight: 400,
                                fontStyle: "normal",
                                fontSize: 16,
                                lineHeight: "26px",
                                letterSpacing: 0,
                                color: "#524348",
                                whiteSpace: "pre-line",
                            }}
                        >
                            {content?.content?.split("\n").slice(1).join("\n")}
                        </Typography>
                    </Grid>

                    {/* Right */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            component="img"
                            src={banner?.imageUrl || "/Images/About2.svg"}
                            alt="Tiffin Tradition"
                            sx={{
                                width: "100%",
                                height: "auto",
                                borderRadius: 1,
                                display: "block",
                            }}
                        />
                    </Grid>

                </Grid>
            </Box>
        </Box>
    );
}