import React, { useState } from "react";
import {
    Box,
    Container,
    Grid,
    Typography,
    Stack,
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    Link,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { postData } from "../../Axios/axios";

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const submit = async (e) => {
        e?.preventDefault();
        setErrors({});
        if (!email) {
            setErrors((s) => ({ ...s, email: "Email is required" }));
            return;
        }
        if (!password) {
            setErrors((s) => ({ ...s, password: "Password is required" }));
            return;
        }

        setLoading(true);
        try {
            const res = await postData("/auth/login", { email, password });
            const token = res?.token || res?.data?.token || res?.data?.token;
            if (token) {
                localStorage.setItem("token", token);
                // optionally store user info if returned
                const user = res?.user || res?.data?.user;
                if (user) localStorage.setItem("user", JSON.stringify(user));
                navigate("/");
            } else {
                setErrors({ form: "Login succeeded but token missing" });
            }
        } catch (err) {
            const message = err?.message || err?.error || (err?.data?.message) || "Login failed";
            setErrors({ form: message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#fff", display: "flex", alignItems: "center", py: 6 }}>
            <Container maxWidth="lg">
                <Grid container spacing={4} alignItems="stretch">
                    {/* Left image panel */}
                    <Grid size={{xs:12,md:7}}>
                        <Box sx={{ position: "relative", width: "100%", height: "100%", maxHeight: 600 }}>
                            <Box component="img" src="/Images/login.png" alt="left" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        </Box>
                    </Grid>

                    {/* Right form panel */}
                    <Grid size={{xs:12,md:5}}>
                        <Box component="form" onSubmit={submit} sx={{ width: "100%", minHeight: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Box sx={{ width: "100%", maxWidth: 420, p: 4.5, borderRadius: 1, boxShadow: "0 6px 20px rgba(71,5,65,0.06)", bgcolor: "rgba(255,255,255,0.98)" }}>
                                <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 700, fontSize: 28, textAlign: "center", color: "#470541" }}>
                                    Welcome Back
                                </Typography>
                                <Typography sx={{ textAlign: "center", color: "#6b6375", mt: 1, mb: 3 }}>
                                    Please enter your details to access your sanctuary.
                                </Typography>

                                {errors.form && <Typography color="error" sx={{ mb: 1 }}>{errors.form}</Typography>}

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>EMAIL OR USERNAME</Typography>
                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        error={!!errors.email}
                                        helperText={errors.email || ""}
                                        InputProps={{ disableUnderline: false }}
                                    />
                                </Box>

                                <Box sx={{ mb: 1 }}>
                                    <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>PASSWORD</Typography>
                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        error={!!errors.password}
                                        helperText={errors.password || ""}
                                        InputProps={{ disableUnderline: false }}
                                    />
                                    <Box sx={{ textAlign: "right", mt: 1 }}>
                                        <Link href="/forgot-password" underline="none" sx={{ fontSize: 12, color: "#6b6375" }}>
                                            FORGOT?
                                        </Link>
                                    </Box>
                                </Box>

                                <FormControlLabel control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} />} label={<Typography sx={{ fontSize: 13 }}>Remember my preferences</Typography>} />

                                <Button type="submit" fullWidth variant="contained" sx={{ mt: 2, bgcolor: "#470541", py: 1.5, fontWeight: 700 }} disabled={loading}>
                                    {loading ? "Logging in..." : "LOGIN TO ACCOUNT"}
                                </Button>

                                <Box sx={{ textAlign: "center", mt: 3 }}>
                                    <Typography sx={{ color: "#6b6375", mb: 1 }}>New to Amrutha?</Typography>
                                    <Button variant="outlined" onClick={() => navigate("/register")} sx={{ borderColor: "#FFD166", color: "#470541" }}>
                                        REGISTER
                                    </Button>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default LoginPage;