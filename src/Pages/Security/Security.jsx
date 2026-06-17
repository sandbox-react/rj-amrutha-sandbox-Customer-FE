import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert
} from "@mui/material";

import { putData } from "../../Axios/axios";
import AccountSidebar from "../../Components/Sidebar/Sidebar";

export default function AccountSecurity() {
  const [tab, setTab] = useState("security");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [snack, setSnack] = useState({ open: false, severity: "success", message: "" });

  const handleCloseSnack = () => setSnack((s) => ({ ...s, open: false }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      setSnack({ open: true, severity: "error", message: "All fields are required" });
      return;
    }
    if (newPassword !== confirmPassword) {
      setSnack({ open: true, severity: "error", message: "New password and confirmation do not match" });
      return;
    }
    setLoading(true);
    try {
      await putData("/auth/change-password", { oldPassword: currentPassword, newPassword });
      setSnack({ open: true, severity: "success", message: "Password updated successfully" });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      const msg = err?.message || (err?.response?.data?.message) || "Failed to update password";
      setSnack({ open: true, severity: "error", message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6, fontFamily: "Georgia, serif" }}>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 3 }}>
          <AccountSidebar value={tab} onChange={setTab} />
        </Grid>

        <Grid size={{ xs: 12, md: 9 }}>
          <Paper variant="outlined" sx={{ p: 4, borderColor: "#f0e7db" }}>
            <Typography sx={{ fontFamily: "Playfair Display", fontSize: 28, color: "#470541", mb: 1 }}>
              Security & Preferences
            </Typography>
            <Typography sx={{ color: "#666", mb: 3 }}>
              Ensure your account remains as secure as it is sophisticated. Manage your login details and communication preferences below.
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <Paper variant="outlined" sx={{ p: 3, borderColor: "#f6efe6" }}>
                <Typography sx={{ fontFamily: "Playfair Display", fontSize: 20, color: "#2B0018", mb: 2,textAlign:"left" }}>
                  Change Password
                </Typography>

                <Grid container spacing={2}>
                  <Grid size={{xs:12,md:6}}>
                    <Typography sx={{ fontSize: 12, color: "#666", mb: 1,textAlign:"left" }}>CURRENT PASSWORD</Typography>
                    <TextField fullWidth type="password" variant="standard" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
                  </Grid>
                  <Grid size={{xs:12,md:6}}>

                  </Grid>

                  <Grid size={{xs:12,md:6}}>
                    <Typography sx={{ fontSize: 12, color: "#666", mb: 1,textAlign:"left" }}>NEW PASSWORD</Typography>
                    <TextField fullWidth type="password" variant="standard" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                  </Grid>

                  <Grid size={{xs:12,md:6}}>
                    <Typography sx={{ fontSize: 12, color: "#666", mb: 1,textAlign:"left" }}>CONFIRM NEW PASSWORD</Typography>
                    <TextField fullWidth type="password" variant="standard" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                  </Grid>

                  <Grid size={{xs:12}} sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                    <Button type="submit" variant="contained" disabled={loading} sx={{ bgcolor: "#470541" }}>
                      Update Password
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={handleCloseSnack}>
        <Alert onClose={handleCloseSnack} severity={snack.severity} sx={{ width: "100%" }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
