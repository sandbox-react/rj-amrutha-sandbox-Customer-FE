import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Button,
  TextField,
  Divider,
} from "@mui/material";
import { getData, postData } from "../../Axios/axios";
import { useNavigate, useLocation } from "react-router-dom";

const currency = (v) => `$${Number(v || 0).toFixed(2)}`;
const TAX_PERCENT = 6;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const fulfillment = location.state?.fulfillment || "pickup"; // 'pickup' or 'delivery'

  const [cart, setCart] = useState({ items: [], subtotal: 0, total: 0 });
  const [loading, setLoading] = useState(true);
  const [companyAddress, setCompanyAddress] = useState(null);

  const [shipping, setShipping] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const resCart = await getData("/cart");
        const payloadCart = resCart?.data ?? resCart;
        setCart(payloadCart || { items: [], subtotal: 0, total: 0 });

        const resCompany = await getData("/company/address");
        const payloadCompany = resCompany?.data ?? resCompany;
        setCompanyAddress(
          payloadCompany || {
            name: "Amrutha Bistro",
            line1: "Flat 402, Heritage Heights,",
            line2: "JP Nagar 7th Phase, Bangalore,",
            city: "",
            state: "Karnataka",
            postalCode: "560078",
            phone: "+91 98765 43210",
          }
        );
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleShippingChange = (field) => (e) => {
    setShipping((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const placeOrder = async () => {
    if (!cart.items.length) {
      alert("Your cart is empty");
      return;
    }

    setPlacingOrder(true);
    try {
      let addressId = null;

      if (fulfillment === "delivery") {
        if (
          !shipping.firstName ||
          !shipping.lastName ||
          !shipping.phone ||
          !shipping.line1 ||
          !shipping.city ||
          !shipping.state ||
          !shipping.postalCode
        ) {
          alert("Please fill all required shipping fields");
          setPlacingOrder(false);
          return;
        }

        const resAddr = await postData("/customers/addresses", {
          fullName: `${shipping.firstName} ${shipping.lastName}`,
          phone: shipping.phone,
          line1: shipping.line1,
          line2: shipping.line2 || null,
          city: shipping.city,
          state: shipping.state,
          postalCode: shipping.postalCode,
          country: shipping.country || "India",
          isDefault: false,
        });
        const addrPayload = resAddr?.data ?? resAddr;
        const createdAddr = addrPayload?.data ?? addrPayload;
        addressId = createdAddr.id;
      }

      const resOrder = await postData("/order-checkout", {
        fulfillment,
        addressId,
        taxPercentage: TAX_PERCENT,
        paymentMethod: "dummy",
      });

      const payloadOrder = resOrder?.data ?? resOrder;
      const result = payloadOrder?.data ?? payloadOrder;
      const orderNumber = result.orderNumber;

      if (!orderNumber) {
        alert("Order created but order number not returned");
        setPlacingOrder(false);
        return;
      }

      navigate(`/order-success/${orderNumber}`, { state: { orderNumber } });
    } catch (e) {
      console.error(e);
      alert(e?.message || "Failed to place order");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ py: 10, textAlign: "center" }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  const subtotal = Number(cart.subtotal || 0);
  const taxAmount = (subtotal * TAX_PERCENT) / 100;
  const total = subtotal + taxAmount;

  const office = companyAddress || {};

  return (
    <Container maxWidth="lg" sx={{ py: 6, fontFamily: "Georgia, serif" }}>
      <Typography variant="body2" color="#6a1b4d" sx={{ mb: 2 }}>
        <span
          onClick={() => navigate("/")}
          style={{ color: "#6a1b4d", textDecoration: "none", cursor: "pointer" }}
        >
          Home
        </span>{" "}
        / Checkout
      </Typography>

      <Typography
        sx={{
          fontFamily: "Playfair Display",
          fontSize: 40,
          color: "#470541",
          mb: 1,
        }}
      >
        {fulfillment === "pickup" ? "Pickup Address" : "Delivery Address"}
      </Typography>
      <Box sx={{ width: 120, height: 3, backgroundColor: "#FBBD34", mb: 3 }} />

      <Grid container spacing={3}>
        {/* LEFT COLUMN */}
        <Grid size={{ xs: 12, md: 8 }}>
          {/* Pickup or Shipping Address */}
          {fulfillment === "pickup" ? (
            <Paper
              variant="outlined"
              sx={{ p: 2.5, mb: 3, borderColor: "#f0e7db" }}
            >
              <Typography
                sx={{
                  fontFamily: "Playfair Display",
                  fontWeight: 600,
                  fontSize: 20,
                  color: "#2B0018",
                  mb: 1,
                  textAlign: "left",
                }}
              >
                Address
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#2B0018",
                  textAlign: "left",
                }}
              >
                Amrutha Bistro
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: 14,
                  color: "#524348",
                  whiteSpace: "pre-line",
                  mt: 1,
                  textAlign: "left",
                }}
              >
                Flat 402, Heritage Heights,{"\n"}
                JP Nagar 7th Phase, Bangalore,{"\n"}
                Karnataka – 560078{"\n"}
                +91 98765 43210
              </Typography>
            </Paper>

          ) : (
            <Paper variant="outlined" sx={{ p: 2.5, mb: 3, borderColor: "#f0e7db" }}>
              <Typography
                sx={{
                  fontFamily: "Playfair Display",
                  fontWeight: 600,
                  fontSize: 20,
                  color: "#2B0018",
                  mb: 2,
                }}
              >
                Shipping Information
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="First Name"
                    fullWidth
                    value={shipping.firstName}
                    onChange={handleShippingChange("firstName")}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Last Name"
                    fullWidth
                    value={shipping.lastName}
                    onChange={handleShippingChange("lastName")}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Email Address"
                    fullWidth
                    value={shipping.email}
                    onChange={handleShippingChange("email")}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Phone Number"
                    fullWidth
                    value={shipping.phone}
                    onChange={handleShippingChange("phone")}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    label="Address Line 1"
                    fullWidth
                    value={shipping.line1}
                    onChange={handleShippingChange("line1")}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    label="Address Line 2"
                    fullWidth
                    value={shipping.line2}
                    onChange={handleShippingChange("line2")}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="City"
                    fullWidth
                    value={shipping.city}
                    onChange={handleShippingChange("city")}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="State"
                    fullWidth
                    value={shipping.state}
                    onChange={handleShippingChange("state")}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="Zip Code"
                    fullWidth
                    value={shipping.postalCode}
                    onChange={handleShippingChange("postalCode")}
                  />
                </Grid>
              </Grid>
            </Paper>
          )}

          {/* Payment Method */}
          <Paper variant="outlined" sx={{ p: 2.5, borderColor: "#f0e7db" }}>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontWeight: 600,
                fontSize: 24,
                color: "#2B0018",
                mb: 2,
              }}
            >
              Payment Method
            </Typography>

            {/* Credit / Debit Card */}
            <Paper
              variant="outlined"
              sx={{ p: 2, mb: 1.5, borderColor: "#f0e7db", bgcolor: "#faf7f4" }}
            >
              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#2B0018",
                }}
              >
                Credit / Debit Card
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: 12,
                  color: "#6b6375",
                  mb: 2,
                }}
              >
                Safe &amp; Secure payments
              </Typography>
              <TextField fullWidth placeholder="Card Number" sx={{ mb: 2 }} />
              <Box sx={{ display: "flex", gap: 2 }}>
                <TextField placeholder="Expiry (MM/YY)" sx={{ flex: 1 }} />
                <TextField placeholder="CVV" sx={{ width: 120 }} />
              </Box>
            </Paper>

            {/* UPI */}
            <Paper
              variant="outlined"
              sx={{ p: 2, mb: 1.5, borderColor: "#f0e7db" }}
            >
              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#2B0018",
                }}
              >
                UPI Payments
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: 12,
                  color: "#6b6375",
                }}
              >
                Google Pay, PhonePe, Paytm
              </Typography>
            </Paper>

            {/* Net Banking */}
            <Paper
              variant="outlined"
              sx={{ p: 2, borderColor: "#f0e7db" }}
            >
              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#2B0018",
                }}
              >
                Net Banking
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: 12,
                  color: "#6b6375",
                }}
              >
                All major Indian banks
              </Typography>
            </Paper>
          </Paper>

          <Button
            variant="contained"
            disabled={placingOrder}
            sx={{
              mt: 3,
              bgcolor: "#470541",
              "&:hover": { bgcolor: "#3b1636" },
              px: 4,
              py: 1.2,
              fontFamily: "Plus Jakarta Sans",
              fontWeight: 700,
            }}
            onClick={placeOrder}
          >
            {placingOrder ? "PLACING ORDER..." : `PLACE ORDER & PAY ${currency(total)}`}
          </Button>
        </Grid>

        {/* RIGHT COLUMN: Order Summary */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper variant="outlined" sx={{ p: 3, borderColor: "#f0e7db" }}>
            <Typography
              sx={{
                fontFamily: "Playfair Display",
                fontWeight: 600,
                fontSize: 24,
                color: "#2B0018",
                mb: 2,
              }}
            >
              Order Summary
            </Typography>

            {cart.items.map((it) => (
              <Box key={it.id} sx={{ display: "flex", gap: 2, mb: 1.5 }}>
                <Box
                  component="img"
                  src={
                    it.product?.thumbnail ||
                    it.product?.imageUrl ||
                    "/placeholder.png"
                  }
                  sx={{ width: 60, height: 50, objectFit: "cover" }}
                />
                <Box>
                  <Typography>{it.product?.name || it.productName}</Typography>
                  <Typography variant="caption">Qty: {it.quantity}</Typography>
                </Box>
                <Box sx={{ marginLeft: "auto", alignSelf: "center" }}>
                  {currency(
                    it.lineTotal ||
                    it.totalPrice ||
                    it.unitPrice * it.quantity
                  )}
                </Box>
              </Box>
            ))}

            <Divider sx={{ my: 1.5 }} />

            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
              <Typography>Subtotal</Typography>
              <Typography>{currency(subtotal)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
              <Typography>tax ({TAX_PERCENT}%)</Typography>
              <Typography>{currency(taxAmount)}</Typography>
            </Box>

            <Divider sx={{ my: 1.5 }} />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 700,
              }}
            >
              <Typography>Total</Typography>
              <Typography>{currency(total)}</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
