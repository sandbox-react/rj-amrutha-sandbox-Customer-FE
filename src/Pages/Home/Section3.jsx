import React, { useEffect, useState, useRef } from "react";
import { Box, Typography, Stack, Button, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { getData, postData } from "../../Axios/axios";

export default function Section3TopSellers() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const scrollerRef = useRef(null);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await getData("/products-extra/top-selling?limit=8");
                // adjust if your helper returns { data: ... }
                const data = Array.isArray(res) ? res : res?.data || [];
                // map to product objects (service returns { product, unitsSold })
                setItems(
                    data.map((r) =>
                        r.product
                            ? { id: r.product.id, name: r.product.name, imageUrl: r.product.imageUrl, price: r.product.basePrice, desc: r.product.description }
                            : { id: r.productId || r.id, name: r.name, imageUrl: r.imageUrl, price: r.basePrice, desc: r.description }
                    )
                );
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    const scroll = (dir = "right") => {
        const el = scrollerRef.current;
        if (!el) return;
        const offset = el.clientWidth * 0.8;
        el.scrollBy({ left: dir === "right" ? offset : -offset, behavior: "smooth" });
    };

    const handleAddToCart = async (product) => {
        try {
            // expected API: POST /cart with { productId, quantity }
            await postData("/cart", { productId: product.id, variantId: null, quantity: 1 });
            // show feedback (toast/snackbar) as needed
            alert(`${product.name} added to cart`);
        } catch (err) {
            console.error(err);
            alert(err?.message || "Add to cart failed");
        }
    };

    if (loading) return null;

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
                py: 10,
                bgcolor: "#f6eef4", // full-bleed background
                boxSizing: "border-box",
                overflow: "hidden",
            }}
        >
            <Box sx={{ maxWidth: "1200px", mx: "auto", px: 2 }}>
                {/* --- START: keep the entire inner content unchanged --- */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                    <Box>
                        <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 700, fontSize: 36, color: "#470541" }}>
                            Our Best Sellers
                        </Typography>
                        <Typography sx={{ color: "#6b6375", mt: 1 }}>Popular Picks</Typography>
                    </Box>

                    <Stack direction="row" spacing={1}>
                        <IconButton aria-label="prev" onClick={() => scroll("left")} sx={{ bgcolor: "#470541", color: "#fff" }}>
                            <ChevronLeftIcon />
                        </IconButton>
                        <IconButton aria-label="next" onClick={() => scroll("right")} sx={{ bgcolor: "#470541", color: "#fff" }}>
                            <ChevronRightIcon />
                        </IconButton>
                    </Stack>
                </Box>

                <Box
                    ref={scrollerRef}
                    sx={{
                        display: "flex",
                        gap: 3,
                        overflowX: "auto",
                        px: 1,
                        scrollSnapType: "x mandatory",
                        WebkitOverflowScrolling: "touch",
                        "&::-webkit-scrollbar": { height: 10 },
                        "&::-webkit-scrollbar-thumb": { background: "#ddd", borderRadius: 8 },
                        pb: 1,
                    }}
                >
                    {items.map((p) => (
                        <Box
                            key={p.id}
                            sx={{
                                flex: "0 0 280px",
                                scrollSnapAlign: "center",
                                background: "#fff",
                                borderRadius: 1,
                                boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                                overflow: "hidden",
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <Box component="img" src={p.imageUrl} alt={p.name} sx={{ width: "100%", height: 160, objectFit: "cover" }} />

                            <Box sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                <Box>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
                                        <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 700, fontSize: 16, color: "#3d0b39" }}>
                                            {p.name}
                                        </Typography>

                                        <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 700, fontSize: 16, color: "#3d0b39" }}>
                                            ${Number(p.price || 0).toFixed(2)}
                                        </Typography>
                                    </Box>

                                    <Typography sx={{ color: "#6b6375", fontSize: 13, mt: 1, textAlign: "left" }}>
                                        {p.desc}
                                    </Typography>
                                </Box>


                                <Box sx={{ mt: 2 }}>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>

                                    </Box>

                                    <Button
                                        fullWidth
                                        onClick={() => handleAddToCart(p)}
                                        sx={{
                                            background: "#470541",
                                            color: "#fff",
                                            textTransform: "none",
                                            borderRadius: 0.5,
                                            py: 1,
                                            "&:hover": { background: "#3a0338" },
                                        }}
                                    >
                                        ADD TO CART
                                    </Button>
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box>
                {/* --- END: inner content --- */}
            </Box>
        </Box>




    );
}