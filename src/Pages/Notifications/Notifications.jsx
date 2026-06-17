import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import { getData, postData } from "../../Axios/axios";
import AccountSidebar from "../../Components/Sidebar/Sidebar";


const timeAgo = (dateStr) => {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  const diffMs = Date.now() - d.getTime();
  const diffH = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffH < 1) return "Just now";
  if (diffH < 24) return `${diffH} hours ago`;
  const diffD = Math.floor(diffH / 24);
  return `${diffD} day${diffD > 1 ? "s" : ""} ago`;
};

const iconForType = (type) => {
  if (type === "coupon") return <LocalOfferIcon sx={{ color: "#b36a00" }} />;
  if (type === "order") return <ReceiptLongIcon sx={{ color: "#470541" }} />;
  return <AccessTimeIcon sx={{ color: "#470541" }} />;
};

export default function AccountNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const res = await getData("/notifications");
      const payload = res?.data ?? res;
      const list = Array.isArray(payload) ? payload : payload?.data ?? [];
      setNotifications(list);
    } catch (e) {
      console.error(e);
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkAll = async () => {
    try {
      await postData("/notifications/mark-all-read");
      await loadNotifications();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6, fontFamily: "Georgia, serif" }}>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 3 }}>
          <AccountSidebar value="notifications" />
        </Grid>

        <Grid size={{ xs: 12, md: 9 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
            <Box>
              <Typography
                sx={{
                  fontFamily: "Playfair Display",
                  fontSize: 34,
                  color: "#470541",
                }}
              >
                Notifications
              </Typography>
              <Typography sx={{ color: "#666", mt: 1 }}>
                Stay updated with your gourmet journey and exclusive offers.
              </Typography>
            </Box>
            <Button variant="text" sx={{ color: "#470541", textTransform: "none" }} onClick={handleMarkAll}>
              Mark all
            </Button>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {notifications.length === 0 && !loading && (
              <Paper variant="outlined" sx={{ p: 4, textAlign: "center", borderColor: "#f0e7db" }}>
                <Typography>No notifications yet</Typography>
              </Paper>
            )}

            {notifications.map((n) => (
              <Paper
                key={n.id}
                variant="outlined"
                sx={{
                  p: 2.5,
                  borderColor: n.isRead ? "#f0e7db" : "#FBBD34",
                  bgcolor: n.isRead ? "#fff" : "#fff8ec",
                }}
              >
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: "#f7e7f3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {iconForType(n.type)}
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: "Playfair Display",
                        fontSize: 18,
                        fontWeight: 600,
                        color: "#2B0018",
                      }}
                    >
                      {n.title}
                    </Typography>
                    <Typography sx={{ fontSize: 14, color: "#4a4a4a", mt: 0.5 }}>
                      {n.message}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#999", mt: 0.5 }}>
                      {timeAgo(n.createdAt)}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
