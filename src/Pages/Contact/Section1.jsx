import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import RoomIcon from "@mui/icons-material/Room";
import CallIcon from "@mui/icons-material/Call";
import MailOutlineIcon from "@mui/icons-material/MailOutlineOutlined";
import { postData } from "../../Axios/axios";

export default function GetInTouch({ selectedSubject }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  // When selectedSubject changes (from Bulk & Catering), sync into form.subject
  useEffect(() => {
    if (selectedSubject) {
      setForm((prev) => ({ ...prev, subject: selectedSubject }));
    }
  }, [selectedSubject]);

  const handleChange = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Name, Email and Message are required");
      return;
    }
    setLoading(true);
    try {
      await postData("/contact", form);
      alert("Thank you! Your message has been sent.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || err?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 6,
        fontFamily: "Georgia, serif",
        background:
          "radial-gradient(129.64% 129.64% at -4116.67% -4116.67%, rgba(212, 175, 55, 0.05) 1.61%, rgba(212, 175, 55, 0) 1.61%)",
      }}
    >
      <Typography
        sx={{
          fontFamily: "Playfair Display",
          fontSize: 40,
          color: "#470541",
          textAlign: "center",
        }}
      >
        Get in Touch
      </Typography>
      <Typography
        sx={{
          color: "#666",
          textAlign: "center",
          mt: 1,
          mb: 5,
        }}
      >
        Step into our sanctuary of Amrutha. Whether you have a question about our
        traditional recipes or wish to host an event, our doors and hearts are always
        open.
      </Typography>

      <Grid container spacing={4}>
        {/* Left: Contact Info Cards */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Paper variant="outlined" sx={{ p: 2.5, borderColor: "#f0e7db" }}>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                <RoomIcon sx={{ color: "#b37a00", mt: 0.5 }} />
                <Box>
                  <Typography
                    sx={{ fontWeight: 700, color: "#470541", textAlign: "left" }}
                  >
                    Ellicott City
                  </Typography>
                  <Typography
                    sx={{ fontSize: 14, color: "#333", mt: 0.5, textAlign: "left" }}
                  >
                    8720 Baltimore National Pike, Heritage Block
                    <br />
                    Ellicott City, MD 21042
                    <br />
                    +1 98765 43120
                  </Typography>
                </Box>
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2.5, borderColor: "#f0e7db" }}>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                <CallIcon sx={{ color: "#b37a00", mt: 0.5 }} />
                <Box>
                  <Typography sx={{ fontWeight: 700, color: "#470541" }}>
                    Direct Line
                  </Typography>
                  <Typography sx={{ fontSize: 14, color: "#333", mt: 0.5 }}>
                    +1 406-456-4041
                  </Typography>
                </Box>
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2.5, borderColor: "#f0e7db" }}>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                <MailOutlineIcon sx={{ color: "#b37a00", mt: 0.5 }} />
                <Box>
                  <Typography sx={{ fontWeight: 700, color: "#470541" }}>
                    Correspondence
                  </Typography>
                  <Typography sx={{ fontSize: 14, color: "#333", mt: 0.5 }}>
                    contact@amruthabistro.com
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Box>
        </Grid>

        {/* Right: Form */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper variant="outlined" sx={{ p: 3.5, borderColor: "#f0e7db" }}>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontSize: 24,
                color: "#2B0018",
                mb: 3,
              }}
            >
              Send a Message
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography
                    sx={{ fontSize: 12, color: "#666", mb: 0.5, textAlign: "left" }}
                  >
                    YOUR FULL NAME
                  </Typography>
                  <TextField
                    fullWidth
                    variant="standard"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange("name")}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography
                    sx={{ fontSize: 12, color: "#666", mb: 0.5, textAlign: "left" }}
                  >
                    EMAIL ADDRESS
                  </Typography>
                  <TextField
                    fullWidth
                    variant="standard"
                    placeholder="name@domain.com"
                    value={form.email}
                    onChange={handleChange("email")}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#666",
                      mb: 0.5,
                      textAlign: "left",
                    }}
                  >
                    SUBJECT
                  </Typography>

                  <FormControl fullWidth variant="standard">
                    <Select
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      displayEmpty
                    >
                      <MenuItem value="" disabled>
                        Select a subject
                      </MenuItem>
                      <MenuItem value="Corporate Gifting">Corporate Gifting</MenuItem>
                      <MenuItem value="Event Catering">Event Catering</MenuItem>
                      <MenuItem value="Others">Others</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Typography
                    sx={{ fontSize: 12, color: "#666", mb: 0.5, textAlign: "left" }}
                  >
                    MESSAGE
                  </Typography>
                  <TextField
                    fullWidth
                    variant="standard"
                    placeholder="Your message here..."
                    multiline
                    minRows={4}
                    value={form.message}
                    onChange={handleChange("message")}
                  />
                </Grid>

                <Grid size={{ xs: 12 }} sx={{ mt: 2, textAlign: "right" }}>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{ bgcolor: "#470541", "&:hover": { bgcolor: "#3b1636" } }}
                  >
                    INQUIRE NOW
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
