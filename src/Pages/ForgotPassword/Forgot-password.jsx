
import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Link,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { postData } from "../../Axios/axios";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!email) {
      setErrors({ email: "Email is required" });
      return;
    }

    setLoading(true);
    try {
      await postData("/auth/forgot-password", { email });
      alert("Reset link / OTP sent to your email");
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      const message = err?.message || err?.error || err?.data?.message || "Failed to send reset link";
      setErrors({ form: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fff", display: "flex", alignItems: "center", py: 6 }}>
      <Container maxWidth="sm">
        <Grid container justifyContent="center">
          <Grid size={{xs:12}}>
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                maxWidth: 420,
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
                  mb: 1,
                }}
              >
                Forgot Password
              </Typography>

              <Typography
                sx={{
                  textAlign: "center",
                  color: "#6b6375",
                  fontSize: 14,
                  mb: 3,
                }}
              >
                Enter your email address and we will send you a link to reset your password.
              </Typography>

              {errors.form && (
                <Typography color="error" sx={{ mb: 1, fontSize: 13, textAlign: "center" }}>
                  {errors.form}
                </Typography>
              )}

              <Box sx={{ mb: 3 }}>
                <Typography sx={{ fontSize: 12, color: "#6b6375", mb: 1, textAlign: "left" }}>
                  EMAIL ADDRESS
                </Typography>

                <TextField
                  fullWidth
                  variant="standard"
                  placeholder="e.g. guest@amrutha.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={!!errors.email}
                  helperText={errors.email || ""}
                  InputProps={{ disableUnderline: false }}
                />
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  bgcolor: "#470541",
                  py: 1.5,
                  fontWeight: 700,
                  mb: 2,
                }}
                disabled={loading}
              >
                {loading ? "Sending..." : "SEND OTP"}
              </Button>

              <Box sx={{ textAlign: "center", mt: 1 }}>
                <Button
                  variant="text"
                  onClick={() => navigate("/login")}
                  sx={{
                    textTransform: "none",
                    color: "#470541",
                    fontSize: 13,
                  }}
                >
                  ← BACK TO LOGIN
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ForgotPasswordPage;