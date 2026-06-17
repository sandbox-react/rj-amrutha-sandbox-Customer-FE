import React from "react";
import { Box, Grid, Typography, Button } from "@mui/material";

export default function VisitTiffinRoom() {
    return (
        <Box
            sx={{
                width: "100vw",
                position: "relative",
                left: "50%",
                right: "50%",
                ml: "-50vw",
                mr: "-50vw",
                bgcolor: "#2b0018",
                py: 6,
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    px: { xs: 2, md: 6 },
                    fontFamily: "Georgia, serif",
                }}
            >
                <Grid container spacing={4} alignItems="center" sx={{ p: 4 }}>

                    {/* Left */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ width: "100%", overflow: "hidden", borderRadius: 1 }}>
                            <Box
                                component="img"
                                src="/Images/Contact.svg"
                                alt="Tiffin Room"
                                sx={{
                                    width: "100%",
                                    maxHeight: 360,
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />
                        </Box>
                    </Grid>

                    {/* Right */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography
                            sx={{
                                fontFamily: "Playfair Display",
                                fontSize: "40px",
                                fontWeight: 700,
                                lineHeight: "48px",
                                color: "#FFE088",
                                verticalAlign: "middle",
                            }}
                        >
                            Visit the Tiffin Room
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "Plus Jakarta Sans",
                                fontSize: "18px",
                                fontWeight: 400,
                                lineHeight: "28px",
                                letterSpacing: "0px",
                                verticalAlign: "middle",
                                color: "#f1d3e5",
                                maxWidth: 520,
                                mb: 3,
                            }}
                        >
                            Experience the art of slow dining in our historic Tiffin Room, where
                            every corner tells a story of spice trades and royal banquets.
                        </Typography>

                        <Box sx={{ mb: 1.5 }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    color: "#f7e7f3",
                                    pb: 1.5, // reduces space below text
                                    mb: 1.5, // spacing before next row
                                    borderBottom: "1px solid #FFB0CF33",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: "Plus Jakarta Sans",
                                        fontSize: "14px",
                                        fontWeight: 600,
                                        lineHeight: "20px",
                                        letterSpacing: "1.4px",
                                        textTransform: "uppercase",
                                        color: "#f7e7f3",
                                    }}
                                >
                                    Monday — Thursday
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily: "Playfair Display",
                                        fontSize: "18px",
                                        fontWeight: 400,
                                        lineHeight: "28px",
                                        color: "#f7e7f3",
                                    }}
                                >
                                    08:00 — 22:00
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    color: "#f7e7f3",
                                    pt: 1.5, // space above
                                    pb: 1.5, // space below
                                    borderBottom: "1px solid #FFB0CF33",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: "Plus Jakarta Sans",
                                        fontSize: "14px",
                                        fontWeight: 600,
                                        lineHeight: "20px",
                                        letterSpacing: "1.4px",
                                        textTransform: "uppercase",
                                        color: "#f7e7f3",
                                    }}
                                >
                                    Friday — Sunday
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily: "Playfair Display",
                                        fontSize: "18px",
                                        fontWeight: 400,
                                        lineHeight: "28px",
                                        color: "#f7e7f3",
                                    }}
                                >
                                    08:00 — 23:30
                                </Typography>
                            </Box>
                        </Box>

                        <Button
                            variant="outlined"
                            sx={{
                                mt: 3,
                                borderColor: "#FBBD34",
                                color: "#FBBD34",
                                borderRadius: 0,
                                px: 3,
                                py: 1,
                                fontSize: 12,
                                letterSpacing: 1,
                            }}
                        >
                            FIND US ON THE MAP
                        </Button>
                    </Grid>

                </Grid>
            </Box>
        </Box>
    );
}