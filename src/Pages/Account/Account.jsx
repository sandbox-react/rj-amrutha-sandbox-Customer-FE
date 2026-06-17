import React, { useEffect, useState } from "react";
import {
    Box,
    Container,
    Grid,
    Paper,
    Typography,
    TextField,
    Button,
    Divider,
} from "@mui/material";

import AccountSidebar from "../../Components/Sidebar/Sidebar";
import { getData, putData } from "../../Axios/axios";

export default function AccountPage() {
    const [tab, setTab] = useState("profile");

    const [user, setUser] = useState({
        fullName: "",
        email: "",
        phone: "",
        dob: "",
        language: "English (UK)",
        preference: "Vegetarian",
        city: "Bangalore",
    });

    useEffect(() => {
        (async () => {
            const res = await getData("/auth/me");
            const u = res?.data ?? res;

            if (u) {
                setUser({
                    fullName: u.name || "",
                    email: u.email || "",
                    phone: u.phone || "",
                    dob: u.dob || "",
                    language: u.language || "English (UK)",
                    preference: u.preference || "Vegetarian",
                    city: u.city || "Bangalore",
                });
            }
        })();
    }, []);

    const handleSave = async () => {
        await putData("/auth/me", user);
    };

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Grid container spacing={4}>
                {/* Sidebar (UNCHANGED) */}
                <Grid size={{ xs: 12, md: 3 }}>
                    <AccountSidebar value={tab} onChange={setTab} />
                </Grid>

                {/* Main Content */}
                <Grid size={{ xs: 12, md: 9 }}>
                    <Paper
                        sx={{
                            p: 4,
                            border: "1px solid #f0e7db",
                            boxShadow: "none",
                        }}
                    >
                        {/* Title */}
                        <Typography
                            sx={{
                                fontFamily: "Playfair Display",
                                fontSize: "28px",
                                fontWeight: 700,
                                color: "#2B0018",
                            }}
                        >
                            Personal Information
                        </Typography>

                        <Typography sx={{ color: "#6b6b6b", mt: 0.5, mb: 3 }}>
                            Update your personal details and how we can reach you.
                        </Typography>

                        <Divider sx={{ mb: 3 }} />

                        {/* FORM GRID */}
                        <Grid container spacing={3}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Typography sx={labelStyle}>FULL NAME</Typography>
                                <TextField
                                    fullWidth
                                    variant="standard"
                                    value={user.fullName}
                                    onChange={(e) =>
                                        setUser({ ...user, fullName: e.target.value })
                                    }
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>
                                <Typography sx={labelStyle}>EMAIL ADDRESS</Typography>
                                <TextField
                                    fullWidth
                                    variant="standard"
                                    value={user.email}
                                    onChange={(e) =>
                                        setUser({ ...user, email: e.target.value })
                                    }
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>
                                <Typography sx={labelStyle}>PHONE NUMBER</Typography>
                                <TextField
                                    fullWidth
                                    variant="standard"
                                    value={user.phone}
                                    onChange={(e) =>
                                        setUser({ ...user, phone: e.target.value })
                                    }
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>
                                <Typography sx={labelStyle}>DATE OF BIRTH</Typography>
                                <TextField
                                    fullWidth
                                    variant="standard"
                                    type="date"
                                    InputLabelProps={{ shrink: true }}
                                    value={user.dob || ""}
                                    onChange={(e) => setUser((p) => ({ ...p, dob: e.target.value || "" }))}
                                />
                            </Grid>
                        </Grid>

                        {/* INFO CARDS */}
                        <Box sx={{ display: "flex", gap: 2, mt: 4 }}>
                            <Box sx={cardStyle}>
                                <Typography sx={cardTitle}>LANGUAGE</Typography>
                                <Typography sx={cardValue}>{user.language}</Typography>
                            </Box>

                           
                        </Box>

                        {/* BUTTONS */}
                        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 5, gap: 2 }}>
                            <Button
                                variant="outlined"
                                sx={{ borderColor: "#470541", color: "#470541" }}
                            >
                                CANCEL
                            </Button>

                            <Button
                                variant="contained"
                                sx={{ bgcolor: "#470541" }}
                                onClick={handleSave}
                            >
                                SAVE CHANGES
                            </Button>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
}

/* STYLES */
const labelStyle = {
    fontSize: 12,
    color: "#666",
    mb: 0.5,
    textAlign: "left",
};

const cardStyle = {
    flex: 1,
    p: 2,
    background: "#f6f2f2",
    borderRadius: 2,
};

const cardTitle = {
    fontSize: 11,
    color: "#6b6b6b",
};

const cardValue = {
    fontSize: 14,
    fontWeight: 600,
    color: "#2B0018",
};