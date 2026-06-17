import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Typography, Paper, Divider, Button } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { getData } from "../../Axios/axios";

const currency = (v) => `$${Number(v || 0).toFixed(2)}`;

export default function OrderSuccess() {
    const { orderNumber: paramOrderNumber } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const TAX_PERCENT = 6;

    useEffect(() => {
        if (!paramOrderNumber) return;
        (async () => {
            try {
                setLoading(true);
                const res = await getData(`/order-checkout/${paramOrderNumber}`);
                const payload = res?.data ?? res;
                setOrder(payload?.data ?? payload);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        })();
    }, [paramOrderNumber]);

    if (loading) return <Container sx={{ py: 8 }}><Typography>Loading…</Typography></Container>;
    if (!order) return (
        <Container sx={{ py: 8 }}>
            <Typography>Order not found</Typography>
            <Button onClick={() => navigate("/")}>Back to Home</Button>
        </Container>
    );

    const subtotal = order.items.reduce((s, it) => s + (it.totalPrice ?? it.unitPrice * it.quantity), 0);
    const tax = Number(((subtotal * TAX_PERCENT) / 100).toFixed(2));
    const total = Number((subtotal + tax).toFixed(2));

    return (
        <Container maxWidth="lg" sx={{ py: 8, fontFamily: "Georgia, serif" }}>
            <Typography
                sx={{
                    fontFamily: "Playfair Display",
                    fontWeight: 700,
                    fontSize: "56px",
                    lineHeight: "64px",
                    letterSpacing: "-1.12px",
                    textAlign: "center",
                    color: "#470541",
                }}
            >
                Thank You for Your Order!
            </Typography>
            <Box sx={{ width: 160, height: 4, backgroundColor: "#FBBD34", mx: "auto", mt: 1, mb: 2 }} />
            <Typography
                sx={{
                    fontFamily: "Plus Jakarta Sans",
                    fontWeight: 400,
                    fontSize: "18px",
                    lineHeight: "28px",
                    letterSpacing: "0px",
                    textAlign: "center",
                    color: "#1C1B1B",
                    mb: 4,
                }}
            >
                Your divine South Indian meal is being prepared with care.
            </Typography>
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                        <Paper
                            variant="outlined"
                            sx={{
                                flex: 1,
                                p: 2,
                                border: "1px solid #FBBD34",
                                borderRadius: 2,
                            }}
                        >
                            <Typography sx={{ fontSize: 12, color: "#6b2b4a" }}>
                                Order ID
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: "Playfair Display",
                                    fontSize: 20,
                                    fontWeight: 700,
                                    mt: 1,
                                }}
                            >
                                #{order.orderNumber}
                            </Typography>
                        </Paper>

                        <Paper
                            variant="outlined"
                            sx={{
                                flex: 1,
                                p: 2,
                                border: "1px solid #FBBD34",
                                borderRadius: 2,
                            }}
                        >
                            <Typography sx={{ fontSize: 12, color: "#6b2b4a" }}>
                                Est. Food Delivery
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: "Playfair Display",
                                    fontSize: 20,
                                    fontWeight: 700,
                                    mt: 1,
                                }}
                            >
                                45 Minutes
                            </Typography>
                        </Paper>

                        <Paper
                            variant="outlined"
                            sx={{
                                flex: 1,
                                p: 2,
                                border: "1px solid #FBBD34",
                                borderRadius: 2,
                            }}
                        >
                            <Typography sx={{ fontSize: 12, color: "#6b2b4a" }}>
                                Current Status
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: "Playfair Display",
                                    fontSize: 20,
                                    fontWeight: 700,
                                    mt: 1,
                                }}
                            >
                                {order.status || "Preparing"}
                            </Typography>
                        </Paper>
                    </Box>

                    <Typography
                        sx={{
                            fontFamily: "Playfair Display",
                            fontSize: 24,
                            color: "#2B0018",
                            mb: 1,
                        }}
                    >
                        Order Summary
                    </Typography>

                    <Paper
                        sx={{
                            p: 2,

                            borderRadius: "8px",
                            backgroundColor: "#fff",
                            boxShadow: "none",
                        }}
                    >
                        {order.items.map((it) => (
                            <Box
                                key={it.id}
                                sx={{
                                    display: "flex",
                                    gap: 2,
                                    alignItems: "center",
                                    p: 1.5,
                                    mb: 1.5,

                                    borderRadius: "8px",
                                    backgroundColor: "#fff",
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 64,
                                        height: 56,
                                        borderRadius: "6px",
                                        overflow: "hidden",
                                        backgroundColor: "#fff",

                                    }}
                                >
                                    <img
                                        src={it.thumbnail || "/placeholder.png"}
                                        alt={it.productName}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                        }}
                                    />
                                </Box>

                                <Box sx={{ flex: 1 }}>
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
                                        {it.productName}
                                    </Typography>


                                </Box>

                                <Box sx={{ textAlign: "right", minWidth: 110 }}>
                                    <Typography sx={{ fontWeight: 600 }}>
                                        {currency(it.totalPrice ?? it.unitPrice)}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mt: 2,
                            }}
                        >
                            <Typography>Subtotal</Typography>
                            <Typography>{currency(subtotal)}</Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mt: 1,
                            }}
                        >
                            <Typography>Tax ({TAX_PERCENT}%)</Typography>
                            <Typography>{currency(tax)}</Typography>
                        </Box>

                        <Divider
                            sx={{
                                my: 2,

                            }}
                        />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mt: 1,
                            }}
                        >
                            <Typography sx={{ fontWeight: 700 }}>
                                Total
                            </Typography>

                            <Typography sx={{ fontWeight: 700 }}>
                                {currency(total)}
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Typography
                        sx={{
                            fontFamily: "Playfair Display",
                            fontWeight: 700,
                            fontSize: "30px",
                            lineHeight: "64px",
                            letterSpacing: "-1.12px",
                            color: "#470541",
                            mb: 1,
                        }}
                    >
                        Delivery Address
                    </Typography>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 2,
                            mb: 3,
                            borderColor: "#f0e7db",
                            textAlign: "left",
                        }}
                    >
                        {order.address ? (
                            <>
                                <Typography sx={{ fontWeight: 700, textAlign: "left" }}>
                                    {order.address.tag || "Home"}
                                </Typography>

                                <Typography
                                    sx={{
                                        whiteSpace: "pre-line",
                                        mt: 1,
                                        color: "#333",
                                        textAlign: "left",
                                    }}
                                >
                                    {order.address.fullName || ""}
                                    {order.address.line1 ? `\n${order.address.line1}` : ""}
                                    {order.address.line2 ? `\n${order.address.line2}` : ""}
                                    {order.address.city ? `\n${order.address.city}` : ""}
                                    {order.address.state ? `, ${order.address.state}` : ""}
                                    {order.address.postalCode ? ` - ${order.address.postalCode}` : ""}
                                    {order.address.phone ? `\n${order.address.phone}` : ""}
                                </Typography>
                            </>
                        ) : (
                            <Typography sx={{ textAlign: "left" }}>
                                No address available
                            </Typography>
                        )}
                    </Paper>

                    <Typography
                        sx={{
                            fontFamily: "Playfair Display",
                            fontWeight: 700,
                            fontSize: "30px",
                            lineHeight: "64px",
                            letterSpacing: "-1.12px",
                            color: "#470541",
                            mb: 1,
                            display: "inline-block",
                            borderBottom: "3px solid #FBBD34",
                            paddingBottom: "4px",
                        }}
                    >
                        Payment Method
                    </Typography>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 2,
                            borderColor: "#f0e7db",
                            textAlign: "left",
                        }}
                    >
                        {order.payment ? (
                            <>
                                <Typography sx={{ fontWeight: 700, textAlign: "left" }}>
                                    {order.payment.provider ||
                                        order.payment.method ||
                                        "Payment Method"}
                                </Typography>

                                {order.payment.transactionId && (
                                    <Typography sx={{ mt: 1, textAlign: "left" }}>
                                        {`Txn: ${order.payment.transactionId}`}
                                    </Typography>
                                )}

                                <Typography
                                    sx={{
                                        color: "#2b1b2b",
                                        mt: 1,
                                        textAlign: "left",
                                    }}
                                >
                                    {order.payment.status === "success"
                                        ? "Paid"
                                        : order.payment.status}
                                </Typography>
                            </>
                        ) : (
                            <Typography sx={{ textAlign: "left" }}>
                                Paid
                            </Typography>
                        )}
                    </Paper>
                </Grid>
            </Grid>

            <Box sx={{ mt: 4, textAlign: "center" }}>
                <Button variant="contained" onClick={() => navigate("/")} sx={{ bgcolor: "#470541" }}>Back to Home</Button>
            </Box>
        </Container>
    );
}
