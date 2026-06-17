
import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { getData } from "../../Axios/axios";

export default function Section2() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await getData("/products/all");
                // If your helper returns { data: ... } adjust accordingly
                setProducts(Array.isArray(res) ? res : res?.data || []);
            } catch (err) {
                console.error("Failed to fetch products", err);
            }
        };
        fetchProducts();
    }, []);

    return (
        <Box sx={{ py: 2, bgcolor: "#fff" }}>
            <Box sx={{ textAlign: "center", mb: 3 }}>
                <Typography
                    sx={{
                        fontFamily: '"Playfair Display", serif',
                        fontWeight: 700,
                        fontStyle: 'normal', // "Bold" isn't valid, weight handles that
                        fontSize: '56px',
                        lineHeight: '64px',
                        letterSpacing: '-1.12px',
                        textAlign: 'center',
                        verticalAlign: 'middle',
                        color: '#470541',
                    }}
                >
                    Our Collections
                </Typography>
                <Typography sx={{
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontWeight: 400,
                    fontStyle: 'normal', // "Regular" isn't valid
                    fontSize: '18px',
                    lineHeight: '28px',
                    letterSpacing: '0px',
                    textAlign: 'center',
                    verticalAlign: 'middle',
                    color: '#1C1B1B',
                }}>Explore our wide range of traditional delicacies</Typography>
            </Box>


            <Box
                sx={{
                    width: "100%",
                    overflowX: "auto",
                    scrollSnapType: "x mandatory",
                    WebkitOverflowScrolling: "touch",
                    display: "flex",
                    gap: 3,
                    px: 0,
                    // scrollbar styling
                    "&::-webkit-scrollbar": { height: 10 },
                    "&::-webkit-scrollbar-thumb": { background: "#ddd", borderRadius: 8 },
                }}
            >
                <Box sx={{ display: "flex", gap: 3, px: 0 }}>
                    {products.map((p) => (
                        <Box
                            key={p.id}
                            sx={{
                                flex: "0 0 300px",
                                scrollSnapAlign: "center",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                textAlign: "center",
                            }}
                        >
                            <Box
                                component="img"
                                src={p.imageUrl}
                                alt={p.name}
                                sx={{
                                    width: 280,
                                    height: 200,
                                    objectFit: "cover",
                                    borderRadius: 1,
                                    boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
                                }}
                            />
                            <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 600, fontSize: 16, color: "#3d0b39", mt: 1.5 }}>
                                {p.name}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
}