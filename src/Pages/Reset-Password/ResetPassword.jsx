import React, { useState } from "react";
import {
    Box,
    Container,
    Grid,
    Typography,
    TextField,
    Button,
    IconButton,
    InputAdornment,
    Link,
    FormControlLabel,
    Checkbox,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate, useLocation } from "react-router-dom";
import { postData } from "../../Axios/axios";

const ResetPasswordPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const emailFromState = location.state?.email || "";

    // in your component state:
    const [email, setEmail] = useState(emailFromState);

    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [remember, setRemember] = useState(false); // just for visual parity

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = {};
        if (!email) errs.email = "Email is required";
        if (!otp) errs.otp = "OTP is required";
        if (!newPassword || newPassword.length < 8) errs.newPassword = "Min. 8 characters";
        if (newPassword !== confirmPassword) errs.confirmPassword = "Passwords do not match";

        setErrors(errs);
        if (Object.keys(errs).length) return;

        setLoading(true);
        try {
            await postData("/auth/reset-password", { email, otp, newPassword });
            alert("Password reset successfully");
            navigate("/login");
        } catch (err) {
            const msg = err?.message || err?.error || err?.data?.message || "Failed to reset password";
            setErrors({ form: msg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#fff", display: "flex", alignItems: "center", py: 6 }}>
            <Container maxWidth="sm">
                <Grid container justifyContent="center">
                    <Grid size={{ xs: 12, }}>
                        <Box
                            sx={{
                                maxWidth: 460,
                                mx: "auto",
                                p: 4.5,
                                borderRadius: 1,
                                boxShadow: "0 6px 20px rgba(71,5,65,0.06)",
                                bgcolor: "rgba(255,255,255,0.98)",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: "Aleo, serif",
                                    fontWeight: 700,
                                    fontSize: 24,
                                    textAlign: "center",
                                    color: "#470541",
                                    mb: 0.5,
                                }}
                            >
                                Security & Sanctuary
                            </Typography>

                            <Typography
                                sx={{
                                    textAlign: "center",
                                    color: "#6b6375",
                                    fontSize: 14,
                                    mb: 3,
                                }}
                            >
                                Re-establish access to your gourmet journey by setting a new, secure password.
                            </Typography>

                            {errors.form && (
                                <Typography color="error" sx={{ mb: 1, fontSize: 13, textAlign: "center" }}>
                                    {errors.form}
                                </Typography>
                            )}

                            <Box component="form" onSubmit={handleSubmit}>
                                <Box sx={{ mb: 2 }}>
                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: "#6b6375",
                                            mb: 1,
                                            textAlign: "left",
                                        }}
                                    >
                                        EMAIL ADDRESS
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        error={!!errors.email}
                                        helperText={errors.email || ""}
                                        InputProps={{ disableUnderline: false }}
                                        disabled
                                    />
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: "#6b6375",
                                            mb: 1,
                                            textAlign: "left",
                                        }}
                                    >
                                        OTP
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        placeholder="Enter 6-digit code"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        error={!!errors.otp}
                                        helperText={errors.otp || ""}
                                        InputProps={{ disableUnderline: false }}
                                    />
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>
                                        NEW PASSWORD
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        type={showNew ? "text" : "password"}
                                        placeholder="Min. 8 characters"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        error={!!errors.newPassword}
                                        helperText={errors.newPassword || ""}
                                        InputProps={{
                                            disableUnderline: false,
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton size="small" onClick={() => setShowNew((s) => !s)}>
                                                        {showNew ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>
                                        CONFIRM NEW PASSWORD
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        type={showConfirm ? "text" : "password"}
                                        placeholder="Repeat new password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        error={!!errors.confirmPassword}
                                        helperText={errors.confirmPassword || ""}
                                        InputProps={{
                                            disableUnderline: false,
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton size="small" onClick={() => setShowConfirm((s) => !s)}>
                                                        {showConfirm ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Box>

                                {/* Optional: mimic star divider under button (like screenshot) */}
                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    sx={{
                                        mt: 2,
                                        bgcolor: "#470541",
                                        py: 1.5,
                                        fontWeight: 700,
                                        textTransform: "none",
                                    }}
                                    disabled={loading}
                                >
                                    {loading ? "Resetting..." : "RESET PASSWORD  →"}
                                </Button>

                                <Box sx={{ textAlign: "center", mt: 3 }}>
                                    <Button
                                        variant="text"
                                        onClick={() => navigate("/login")}
                                        sx={{
                                            textTransform: "none",
                                            color: "#470541",
                                            fontSize: 13,
                                        }}
                                    >
                                        Return to Login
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

export default ResetPasswordPage;
