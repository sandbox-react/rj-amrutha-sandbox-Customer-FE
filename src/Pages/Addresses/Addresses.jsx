import React, { useEffect, useState } from "react";
import {
    Box,
    Container,
    Grid,
    Paper,
    Typography,
    Button,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { getData, putData, postData, deleteData } from "../../Axios/axios";
import AccountSidebar from "../../Components/Sidebar/Sidebar";


export default function AccountAddresses() {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({
        tag: "",
        fullName: "",
        line1: "",
        line2: "",
        city: "",
        state: "",
        postalCode: "",
        phone: "",
    });

    const loadAddresses = async () => {
        setLoading(true);
        try {
            const res = await getData("/customers/addresses");
            const payload = res?.data ?? res;
            const list = Array.isArray(payload) ? payload : payload?.data ?? [];
            setAddresses(list);
        } catch (e) {
            console.error(e);
            setAddresses([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAddresses();
    }, []);

    const openAddDialog = () => {
        setEditingId(null);
        setForm({
            tag: "",
            fullName: "",
            line1: "",
            line2: "",
            city: "",
            state: "",
            postalCode: "",
            phone: "",
        });
        setDialogOpen(true);
    };

    const openEditDialog = (addr) => {
        setEditingId(addr.id);
        setForm({
            tag: addr.tag || "",
            fullName: addr.fullName || "",
            line1: addr.line1 || "",
            line2: addr.line2 || "",
            city: addr.city || "",
            state: addr.state || "",
            postalCode: addr.postalCode || "",
            phone: addr.phone || "",
        });
        setDialogOpen(true);
    };

    const saveAddress = async () => {
        try {
            if (editingId) {
                await putData(`/customers/addresses/${editingId}`, form);
            } else {
                await postData("/customers/addresses", form);
            }
            setDialogOpen(false);
            await loadAddresses();
        } catch (e) {
            console.error(e);
            alert(e?.response?.data?.message || e?.message || "Failed to save address");
        }
    };

    const deleteAddressHandler = async (id) => {
        if (!window.confirm("Delete this address?")) return;
        try {
            await deleteData(`/customers/addresses/${id}`);
            await loadAddresses();
        } catch (e) {
            console.error(e);
            alert(e?.response?.data?.message || e?.message || "Failed to delete address");
        }
    };

    const renderCard = (addr) => (
        <Paper
            key={addr.id}
            variant="outlined"
            sx={{
                p: 2.5,
                borderColor: "#f0e7db",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
            }}
        >
            <Box sx={{ mb: 2 }}>
                <Typography
                    sx={{
                        fontFamily: "Playfair Display",
                        fontWeight: 600,
                        fontSize: 18,
                        color: "#470541",
                        mb: 0.5,
                        textAlign: "left",
                    }}
                >
                    {addr.tag || "Home"}
                </Typography>
                <Typography sx={{ fontSize: 14, color: "#1C1B1B", whiteSpace: "pre-line",textAlign: "left" }}>
                    {addr.fullName && `${addr.fullName}\n`}
                    {addr.line1}
                    {addr.line2 ? `, ${addr.line2}` : ""}
                    {`\n${addr.city}, ${addr.state} ${addr.postalCode || ""}`}
                    {addr.phone ? `\n${addr.phone}` : ""}
                </Typography>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
                <Button
                    variant="outlined"
                    size="small"
                    sx={{ borderColor: "#470541", color: "#470541", px: 2 }}
                    onClick={() => openEditDialog(addr)}
                >
                    Edit
                </Button>
                <Button
                    variant="text"
                    size="small"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => deleteAddressHandler(addr.id)}
                >
                    Delete
                </Button>
            </Box>
        </Paper>
    );

    return (
        <Container maxWidth="lg" sx={{ py: 6, fontFamily: "Georgia, serif" }}>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 3 }}>
                    <AccountSidebar value="addresses" />
                </Grid>

                <Grid size={{ xs: 12, md: 9 }}>
                    <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Box>
                            <Typography
                                sx={{
                                    fontFamily: "Playfair Display",
                                    fontSize: 34,
                                    color: "#470541",
                                }}
                            >
                                Saved Addresses
                            </Typography>
                            <Typography sx={{ color: "#666", mt: 1 }}>
                                Manage your delivery locations for a faster checkout experience.
                            </Typography>
                        </Box>
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={openAddDialog}
                            sx={{ bgcolor: "#470541", "&:hover": { bgcolor: "#3b1636" } }}
                        >
                            Add New Address
                        </Button>
                    </Box>

                    <Grid container spacing={3}>
                        {addresses.map((addr) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={addr.id}>
                                {renderCard(addr)}
                            </Grid>
                        ))}

                        <Grid size={{ xs:12, sm: 6 }}>
                            <Paper
                                variant="outlined"
                                sx={{
                                    p: 3,
                                    borderColor: "#f0e7db",
                                    borderStyle: "dashed",
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    textAlign: "center",
                                    cursor: "pointer",
                                }}
                                onClick={openAddDialog}
                            >
                                <IconButton
                                    sx={{
                                        bgcolor: "#f8e8d8",
                                        mb: 1,
                                        "&:hover": { bgcolor: "#f1ddcc" },
                                    }}
                                >
                                    <AddIcon sx={{ color: "#470541" }} />
                                </IconButton>
                                <Typography
                                    sx={{
                                        fontFamily: "Playfair Display",
                                        fontWeight: 600,
                                        fontSize: 18,
                                        color: "#470541",
                                        mb: 0.5,
                                    }}
                                >
                                    Add New Address
                                </Typography>
                                <Typography sx={{ fontSize: 13, color: "#777" }}>
                                    Save a new location for royal dining deliveries.
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>

                    <Box
                        sx={{
                            mt: 5,
                            p: 3,
                            bgcolor: "#2b0018",
                            color: "#fff",
                            borderRadius: 1,
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Box>
                            <Typography
                                sx={{
                                    fontFamily: "Playfair Display",
                                    fontSize: 20,
                                    fontWeight: 600,
                                    mb: 0.5,
                                }}
                            >
                                Need help with deliveries?
                            </Typography>
                            <Typography sx={{ fontSize: 14, color: "#f5d8f0" }}>
                                Our concierge team is available 24/7 to assist you with delivery coordination or location updates.
                            </Typography>
                        </Box>
                        <Button
                            variant="outlined"
                            sx={{
                                borderColor: "#FBBD34",
                                color: "#FBBD34",
                                fontWeight: 600,
                            }}
                        >
                            Contact Concierge
                        </Button>
                    </Box>
                </Grid>
            </Grid>

            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{editingId ? "Edit Address" : "Add New Address"}</DialogTitle>
                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
                    <TextField
                        label="Label (Home / Office)"
                        value={form.tag}
                        onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
                    />
                    <TextField
                        label="Full Name"
                        value={form.fullName}
                        onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    />
                    <TextField
                        label="Address Line 1"
                        value={form.line1}
                        onChange={(e) => setForm((p) => ({ ...p, line1: e.target.value }))}
                    />
                    <TextField
                        label="Address Line 2"
                        value={form.line2}
                        onChange={(e) => setForm((p) => ({ ...p, line2: e.target.value }))}
                    />
                    <Box sx={{ display: "flex", gap: 2 }}>
                        <TextField
                            label="City"
                            value={form.city}
                            onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                            sx={{ flex: 1 }}
                        />
                        <TextField
                            label="State"
                            value={form.state}
                            onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                            sx={{ flex: 1 }}
                        />
                    </Box>
                    <Box sx={{ display: "flex", gap: 2 }}>
                        <TextField
                            label="Postal Code"
                            value={form.postalCode}
                            onChange={(e) => setForm((p) => ({ ...p, postalCode: e.target.value }))}
                            sx={{ flex: 1 }}
                        />
                        <TextField
                            label="Phone"
                            value={form.phone}
                            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                            sx={{ flex: 1 }}
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button variant="contained" sx={{ bgcolor: "#470541" }} onClick={saveAddress}>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
}
