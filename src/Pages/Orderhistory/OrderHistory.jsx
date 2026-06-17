import React, { useEffect, useState } from "react";
import {
    Box,
    Container,
    Grid,
    Paper,
    Typography,
    Button,
    Divider,
    Chip,
    Stack,
} from "@mui/material";
import { getData, postData } from "../../Axios/axios";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import AccountSidebar from "../../Components/Sidebar/Sidebar";

const currency = (v) => `$${Number(v || 0).toFixed(2)}`;

export default function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const loadOrders = async () => {
        setLoading(true);
        try {
            const res = await getData("/order-history");
            const payload = res?.data ?? res;
            const rows = payload?.data?.rows ?? payload?.rows ?? payload?.data ?? [];
            setOrders(rows);
        } catch (e) {
            console.error(e);
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const handleViewDetails = (orderNumber) => navigate(`/order-success/${orderNumber}`);
    const handleReorder = async (orderId) => {
        try {
            await postData(`/order-history/${orderId}/reorder`);
            navigate("/cart");
        } catch (e) {
            console.error(e);
            alert(e?.response?.data?.message || e?.message || "Failed to reorder");
        }
    };

    const handleDownloadAll = () => {
        const excelData = orders.map((o) => ({
            "Order Number": o.orderNumber,
            "Date": o.createdAt
                ? new Date(o.createdAt).toLocaleDateString()
                : "",
            "Status": o.status || "",
            "Items": o.itemsSummary || "",
            "Total Amount": o.totalAmount || 0,
        }));

        const worksheet = XLSX.utils.json_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Order History"
        );

        XLSX.writeFile(workbook, "Order_History.xlsx");
    };

    return (
        <Container maxWidth="lg" sx={{ py: 6, fontFamily: "Georgia, serif" }}>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 3 }}>
                    <AccountSidebar value="orders" />
                </Grid>

                <Grid size={{ xs: 12, md: 9 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                        <Box>
                            <Typography sx={{ fontFamily: "Playfair Display", fontSize: 34, color: "#470541" }}>Order History</Typography>
                            <Typography sx={{ color: "#666", mt: 1 }}>Relive your culinary journeys at Amrutha Gourmet Cafeteria.</Typography>
                        </Box>
                        <Button variant="outlined" sx={{ borderColor: "#470541", color: "#470541" }} onClick={handleDownloadAll}>Download All</Button>
                    </Box>

                    <Box>
                        {orders.length === 0 && !loading && (
                            <Paper variant="outlined" sx={{ p: 4, textAlign: "center", borderColor: "#f0e7db" }}>
                                <Typography>No orders yet</Typography>
                            </Paper>
                        )}

                        {orders.map((o) => (
                            <Paper key={o.id} variant="outlined" sx={{ p: 3, mb: 3, borderColor: "#f0e7db" }}>
                                <Grid container alignItems="center">
                                    <Grid size={{ xs: 8, sm: 9 }}>
                                        <Stack direction="row" alignItems="center" spacing={2}>
                                            <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: "#fff7ef", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                <Typography>🍽️</Typography>
                                            </Box>
                                            <Box>
                                                <Typography sx={{ fontWeight: 700 }}>#{o.orderNumber}</Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    Placed on{" "}
                                                    {o.createdAt
                                                        ? new Date(o.createdAt).toLocaleDateString()
                                                        : "-"}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 3 }} sx={{ textAlign: "right" }}>
                                        <Chip label={o.status?.toUpperCase() || "IN PROGRESS"} sx={{ bgcolor: o.status === "delivered" ? "#f3f3f3" : "#fff3d9", color: o.status === "delivered" ? "#777" : "#b37a00", fontWeight: 700 }} />
                                    </Grid>
                                </Grid>

                                <Divider sx={{ my: 2 }} />

                                <Grid container>
                                    <Grid size={{ xs: 12, md: 8 }}>
                                        <Typography sx={{ fontSize: 13, color: "#8a7a7a", mb: 1, textAlign: "left" }}>
                                            ORDER SUMMARY
                                        </Typography>

                                        <Typography sx={{ color: "#333", textAlign: "left" }}>
                                            {o.itemsSummary}
                                        </Typography>
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 4 }} sx={{ textAlign: "right" }}>
                                        <Typography sx={{ fontWeight: 700, fontSize: 18 }}>
                                            {currency(o.totalAmount)}
                                        </Typography>

                                        <Box
                                            sx={{
                                                mt: 2,
                                                display: "flex",
                                                gap: 2,
                                                justifyContent: "flex-start",
                                            }}
                                        >
                                            <Button
                                                variant="outlined"
                                                onClick={() => handleViewDetails(o.orderNumber)}
                                                sx={{ borderColor: "#7a3a3a", color: "#7a3a3a" }}
                                            >
                                                Order Details
                                            </Button>

                                            <Button
                                                variant="contained"
                                                onClick={() => handleReorder(o.id)}
                                                sx={{ bgcolor: "#470541" }}
                                            >
                                                Reorder
                                            </Button>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Paper>
                        ))}
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
}
