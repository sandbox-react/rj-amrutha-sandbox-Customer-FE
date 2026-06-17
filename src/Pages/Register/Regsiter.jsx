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

const RegisterPage = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [agree, setAgree] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const submit = async (e) => {
        e.preventDefault();
        setErrors({});
        if (!name) return setErrors((s) => ({ ...s, name: "Full name is required" }));
        if (!email) return setErrors((s) => ({ ...s, email: "Email is required" }));
        if (!password || password.length < 6) return setErrors((s) => ({ ...s, password: "Password must be at least 6 characters" }));
        if (!agree) return setErrors((s) => ({ ...s, agree: "You must agree to terms" }));

        setLoading(true);
        try {
            const payload = { name, email, phone, password, role: "customer" };
            const res = await postData("/auth/register", payload);
            const token = res?.token || res?.data?.token || res?.data?.token;
            if (token) {
                localStorage.setItem("token", token);
                const user = res?.user || res?.data?.user;
                if (user) localStorage.setItem("user", JSON.stringify(user));
                navigate("/");
            } else {
                setErrors({ form: "Registration succeeded but token missing" });
            }
        } catch (err) {
            const msg = err?.message || err?.error || err?.data?.message || "Registration failed";
            setErrors({ form: msg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#fff", display: "flex", alignItems: "center", py: 6 }}>
            <Container maxWidth="lg">
                <Grid container spacing={4} alignItems="stretch">

                    <Grid size={{ xs: 12, md: 7 }}>
                        <Box sx={{ maxWidth: 500 ,ml:5}}>
                            <Typography
                                sx={{
                                    fontFamily: "Aleo, serif",
                                    fontWeight: 700,
                                    fontSize: { xs: 28, md: 32 },
                                    lineHeight: "40px",
                                    letterSpacing: "-0.5px",
                                    color: "#470541",
                                    mb: 2,
                                }}
                            >
                                Begin Your Gourmet Journey
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#6b6375",
                                    fontSize: 14,
                                    lineHeight: "22px",
                                    mb: 3,
                                }}
                            >
                                Join the Heritage Tiffin community and experience the divine nectar of authentic Indian
                                culinary traditions, delivered with uncompromising luxury.
                            </Typography>
                        </Box>

                        <Box
                            component="img"
                            src="/Images/Register.svg"
                            alt="left"
                            sx={{
                                width: "100%",
                                height: "100%",
                                maxHeight: 400,
                                objectFit: "cover",
                                display: "block",
                                borderRadius: 1,
                            }}
                        />
                    </Grid>


                    <Grid size={{ xs: 12, md: 5 }}>
                        <Box component="form" onSubmit={submit} sx={{ width: "100%", minHeight: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Box sx={{ width: "100%", maxWidth: 420, p: 4.5, borderRadius: 1, boxShadow: "0 6px 20px rgba(71,5,65,0.06)", bgcolor: "rgba(255,255,255,0.98)" }}>
                                <Typography sx={{ fontFamily: "Aleo, serif", fontWeight: 700, fontSize: 28, textAlign: "center", color: "#470541" }}>
                                    Create Account
                                </Typography>
                                <Typography sx={{ textAlign: "center", color: "#6b6375", mt: 1, mb: 3 }}>
                                    Enter your details to join the community
                                </Typography>

                                {errors.form && <Typography color="error" sx={{ mb: 1 }}>{errors.form}</Typography>}

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>FULL NAME</Typography>
                                    <TextField fullWidth variant="standard" placeholder="Ananya Sharma" value={name} onChange={(e) => setName(e.target.value)} error={!!errors.name} helperText={errors.name || ""} />
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>EMAIL ADDRESS</Typography>
                                    <TextField fullWidth variant="standard" placeholder="ananya@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={!!errors.email} helperText={errors.email || ""} />
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>PHONE NUMBER</Typography>
                                    <TextField fullWidth variant="standard" placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} />
                                </Box>

                                <Box sx={{ mb: 1 }}>
                                    <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>PASSWORD</Typography>
                                    <TextField fullWidth variant="standard" type="password" value={password} onChange={(e) => setPassword(e.target.value)} error={!!errors.password} helperText={errors.password || ""} />
                                </Box>

                                <FormControlLabel control={<Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)} />} label={<Typography sx={{ fontSize: 13 }}>I agree to the <Link href="#" underline="none">Terms & Conditions</Link> and <Link href="#" underline="none">Privacy Policy</Link>.</Typography>} />
                                {errors.agree && <Typography color="error" sx={{ fontSize: 12 }}>{errors.agree}</Typography>}

                                <Button type="submit" fullWidth variant="contained" sx={{ mt: 2, bgcolor: "#470541", py: 1.5, fontWeight: 700 }} disabled={loading}>
                                    {loading ? "Creating..." : "CREATE ACCOUNT"}
                                </Button>

                                <Box sx={{ textAlign: "center", mt: 3 }}>
                                    <Typography sx={{ color: "#6b6375", mb: 1 }}>Already have an account? <Link href="/login" underline="none">Login here</Link></Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default RegisterPage;