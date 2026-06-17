

import React, { useEffect, useState } from "react";
import {
    Box,
    Container,
    Grid,
    Typography,
    Paper,
    Button,
    IconButton,
    Avatar,
    Divider,
    CircularProgress,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Radio,
    RadioGroup,
    FormControlLabel,
} from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { deleteData, getData, putData } from "../../Axios/axios";
import { useNavigate } from "react-router-dom";

const currency = (v) => `$${Number(v || 0).toFixed(2)}`;

export default function CartPage() {
    const [cart, setCart] = useState({ items: [], subtotal: 0, total: 0 });
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(null);
    const [taxPercentage, setTaxPercentage] = useState(5);
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [fulfillment, setFulfillment] = useState("pickup"); // 'pickup' or 'delivery'
    const navigate = useNavigate();

    const loadCart = async () => {
        setLoading(true);
        try {
            const res = await getData("/cart");
            const payload = res?.data ?? res;
            setCart(payload || { items: [], subtotal: 0, total: 0 });
        } catch (e) {
            console.error(e);
            setCart({ items: [], subtotal: 0, total: 0 });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCart();
    }, []);

    const changeQty = async (item, qty) => {
        if (qty < 0) return;
        setUpdating(item.id);
        try {
            await putData(`/cart/items/${item.id}`, { quantity: qty });
            await loadCart();
        } catch (e) {
            console.error(e);
        } finally {
            setUpdating(null);
        }
    };

    const removeItem = async (item) => {
        if (!window.confirm("Remove this item?")) return;
        try {
            await deleteData(`/cart/items/${item.id}`);
            await loadCart();
        } catch (e) {
            console.error(e);
        }
    };

    const clearCart = async () => {
        if (!window.confirm("Clear your cart?")) return;
        try {
            await deleteData("/cart/clear");
            await loadCart();
        } catch (e) {
            console.error(e);
        }
    };

    // open dialog instead of navigate directly
    const handleOpenCheckout = () => setCheckoutOpen(true);
    const handleCloseCheckout = () => setCheckoutOpen(false);

    // final proceed action from dialog
    const handleConfirmCheckout = () => {
        navigate("/checkout", {
            state: {
                fulfillment,
            },
        });
    };

    if (loading) {
        return (
            <Box sx={{ py: 10, textAlign: "center" }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 6, fontFamily: "Georgia, serif" }}>
            <Typography variant="body2" color="#6a1b4d" gutterBottom sx={{ textAlign: "left" }}>
                <span
                    onClick={() => navigate("/")}
                    style={{ color: "#6a1b4d", textDecoration: "none", cursor: "pointer" }}
                >
                    Home
                </span>{" "}
                / Cart
            </Typography>

            <Box sx={{ mb: 4 }}>
                <Box>
                    <Typography
                        sx={{
                            fontFamily: "Playfair Display",
                            fontWeight: 700,
                            fontSize: "56px",
                            lineHeight: "64px",
                            letterSpacing: "-1.12px",
                            color: "#470541",
                            textAlign: "left",
                        }}
                    >
                        Your Selection
                    </Typography>

                    <Box sx={{ width: "306px", height: "3px", backgroundColor: "#FBBD34" }} />
                </Box>
                <Typography
                    sx={{
                        fontFamily: "Plus Jakarta Sans",
                        fontWeight: 400,
                        fontSize: "18px",
                        lineHeight: "28px",
                        letterSpacing: "0px",
                        color: "#1C1B1B",
                        textAlign: "left",
                    }}
                >
                    Review your heritage menu for today.
                </Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Box>
                        {cart.items.length === 0 ? (
                            <Paper variant="outlined" sx={{ p: 6, textAlign: "center", color: "text.secondary" }}>
                                Your cart is empty
                            </Paper>
                        ) : (
                            cart.items.map((item) => {
                                const product = item.product || {};
                                const img = product.imageUrl || product.images?.[0] || product.thumbnail || "";
                                return (
                                    <Paper
                                        key={item.id}
                                        variant="outlined"
                                        sx={{
                                            display: "flex",
                                            p: 2,
                                            mb: 2,
                                            alignItems: "flex-start",
                                            borderColor: "#f0e7db",
                                        }}
                                    >
                                        <Avatar
                                            variant="rounded"
                                            src={img}
                                            alt={product.name}
                                            sx={{ width: 140, height: 90, mr: 2, border: "1px solid #eee" }}
                                        />

                                        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                                            <Typography
                                                sx={{
                                                    fontFamily: "Playfair Display",
                                                    fontWeight: 400,
                                                    fontSize: "20px",
                                                    lineHeight: "28px",
                                                    letterSpacing: "0px",
                                                    color: "#2B0018",
                                                    textAlign: "left",
                                                }}
                                            >
                                                {product.name || "Unnamed Product"}
                                            </Typography>
                                            <Typography
                                                sx={{
                                                    fontFamily: "Plus Jakarta Sans",
                                                    fontWeight: 400,
                                                    fontSize: "14px",
                                                    lineHeight: "28px",
                                                    letterSpacing: "0px",
                                                    color: "#1C1B1B",
                                                    mb: 1,
                                                    textAlign: "left",
                                                }}
                                            >
                                                {product.shortDescription || product.description || "Chef's Special"}
                                            </Typography>

                                            <Paper sx={{ display: "inline-flex", alignItems: "center", border: "1px solid #5d1f4a", borderRadius: 1, px: 1 }}>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => changeQty(item, Math.max(0, item.quantity - 1))}
                                                    disabled={updating === item.id}
                                                    sx={{ color: "#5d1f4a" }}
                                                >
                                                    <RemoveIcon />
                                                </IconButton>

                                                <Box sx={{ px: 1, fontWeight: 700, minWidth: 28, textAlign: "center" }}>{item.quantity}</Box>

                                                <IconButton
                                                    size="small"
                                                    onClick={() => changeQty(item, item.quantity + 1)}
                                                    disabled={updating === item.id}
                                                    sx={{ color: "#5d1f4a" }}
                                                >
                                                    <AddIcon />
                                                </IconButton>
                                            </Paper>
                                        </Box>

                                        <Box sx={{ width: 180, textAlign: "right" }}>
                                            <Typography
                                                sx={{
                                                    fontFamily: "Playfair Display",
                                                    fontWeight: 700,
                                                    fontSize: "30px",
                                                    lineHeight: "24px",
                                                    letterSpacing: "1.6px",
                                                    textTransform: "uppercase",
                                                    color: "#470541",
                                                    mt: 2,
                                                }}
                                            >
                                                {currency(item.unitPrice)}
                                            </Typography>
                                        </Box>
                                    </Paper>
                                );
                            })
                        )}
                    </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper variant="outlined" sx={{ p: 3, borderColor: "#f0e7db" }}>
                        <Typography
                            sx={{
                                fontFamily: "Playfair Display",
                                fontWeight: 600,
                                fontSize: "30px",
                                lineHeight: "28px",
                                letterSpacing: "0px",
                                color: "#2B0018",
                                mb: 2,
                            }}
                        >
                            Order Summary
                        </Typography>

                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                            <Typography
                                sx={{
                                    fontFamily: "Plus Jakarta Sans",
                                    fontWeight: 600,
                                    fontSize: "16px",
                                    lineHeight: "20px",
                                    letterSpacing: "0px",
                                    color: "#524348",
                                }}
                            >
                                Subtotal
                            </Typography>

                            <Typography
                                sx={{
                                    fontFamily: "Plus Jakarta Sans",
                                    fontWeight: 600,
                                    fontSize: "16px",
                                    lineHeight: "20px",
                                    letterSpacing: "0px",
                                    color: "#524348",
                                }}
                            >
                                {currency(cart.subtotal)}
                            </Typography>
                        </Box>

                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Typography
                                    sx={{
                                        fontFamily: "Plus Jakarta Sans",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        lineHeight: "20px",
                                        letterSpacing: "0px",
                                        color: "#524348",
                                    }}
                                >
                                    Tax
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily: "Plus Jakarta Sans",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        lineHeight: "20px",
                                        letterSpacing: "0px",
                                        color: "#524348",
                                    }}
                                >
                                    6%
                                </Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Typography
                                    sx={{
                                        fontFamily: "Plus Jakarta Sans",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        lineHeight: "20px",
                                        letterSpacing: "0px",
                                        color: "#524348",
                                    }}
                                >
                                    {currency((Number(cart.subtotal) * taxPercentage) / 100)}
                                </Typography>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 1 }} />

                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2, fontWeight: 700 }}>
                            <Typography>Total</Typography>
                            <Typography>{currency((Number(cart.subtotal) * (100 + taxPercentage)) / 100)}</Typography>
                        </Box>

                        <Button
                            variant="contained"
                            fullWidth
                            onClick={handleOpenCheckout}
                            sx={{ bgcolor: "#4a1c44", "&:hover": { bgcolor: "#3b1636" }, mb: 1 }}
                        >
                            PROCEED TO CHECKOUT
                        </Button>

                        <Button variant="outlined" fullWidth onClick={clearCart}>
                            Clear Cart
                        </Button>
                    </Paper>
                </Grid>
            </Grid>

            {/* Checkout selection dialog */}
            <Dialog open={checkoutOpen} onClose={handleCloseCheckout} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ fontFamily: "Playfair Display", color: "#470541" }}>Checkout Selection</DialogTitle>
                <DialogContent>
                    <Box
                        sx={{
                            mt: 1,
                            display: "flex",
                            justifyContent: "center",
                            width: "100%",
                        }}
                    >
                        <RadioGroup
                            row
                            value={fulfillment}
                            onChange={(e) => setFulfillment(e.target.value)}
                            sx={{
                                gap: 4,
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            <FormControlLabel
                                value="pickup"
                                control={
                                    <Radio
                                        sx={{
                                            color: "#470541",
                                            "&.Mui-checked": { color: "#470541" },
                                        }}
                                    />
                                }
                                label={
                                    <Typography sx={{ fontFamily: "Plus Jakarta Sans" }}>
                                        Pickup
                                    </Typography>
                                }
                            />

                            <FormControlLabel
                                value="delivery"
                                control={
                                    <Radio
                                        sx={{
                                            color: "#470541",
                                            "&.Mui-checked": { color: "#470541" },
                                        }}
                                    />
                                }
                                label={
                                    <Typography sx={{ fontFamily: "Plus Jakarta Sans" }}>
                                        Delivery
                                    </Typography>
                                }
                            />
                        </RadioGroup>
                    </Box>
                </DialogContent>

                <DialogActions sx={{ p: 3, display: "flex", flexDirection: "column", gap: 1 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={handleConfirmCheckout}
                        sx={{ bgcolor: "#4a1c44", "&:hover": { bgcolor: "#3b1636" } }}
                    >
                        PROCEED TO CHECKOUT
                    </Button>

                    <Button fullWidth onClick={handleCloseCheckout}>
                        Cancel
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
}




