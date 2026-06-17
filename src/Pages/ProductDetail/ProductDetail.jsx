import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { getData, postData } from "../../Axios/axios";
import NumberSpinner from "../../Components/NumberSpinner/NumberSpinner";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const fetchProduct = async () => {
    try {
      const res = await getData(`/products/${id}`);
      const data = res?.data || res;
      setProduct(data);
    } catch (err) {
      console.error(err);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const doAddToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await postData("/cart", {
        productId: product.id,
        variantId: null,
        quantity: qty,
      });
      alert(`${product.name} added to cart`);
    } catch (err) {
      console.error(err);
      alert(err?.message || "Failed to add to cart");
    }
  };

  const handleAddToCartClick = () => {
    setConfirmOpen(true);
  };

  const handleConfirmYes = async () => {
    setConfirmOpen(false);
    await doAddToCart();
  };

  const handleConfirmNo = () => {
    setConfirmOpen(false);
  };

  if (loading || !product) {
    return (
      <Box sx={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  const base = Number(product.basePrice || 0);
  const total = Number(product.totalPrice || base);
  const hasDiscount = total < base;

  let discountLabel = "";
  const dv = Number(product.discountValue || 0);
  if (hasDiscount && dv > 0) {
    if (product.discountType === "percentage") {
      discountLabel = `${dv.toFixed(0)}% OFF`;
    } else if (product.discountType === "flat") {
      discountLabel = `$${dv.toFixed(2)} OFF`;
    }
  }

  return (
    <Box sx={{ py: 6, bgcolor: "#fff" }}>
      <Container maxWidth="lg">
        <Typography
          sx={{
            mb: 2,
            textAlign: "left",
            fontFamily: "Plus Jakarta Sans",
            fontWeight: 600,
            fontSize: "18px",
            lineHeight: "28px",
            letterSpacing: "0px",
            verticalAlign: "middle",
            color: "#6B6375",
          }}
        >
          Home / {product.Category?.name || "Category"} / {product.name}
        </Typography>

        <Grid container spacing={4}>
          {/* LEFT: image */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                width: "100%",
                borderRadius: 1,
                overflow: "hidden",
                boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
              }}
            >
              <Box
                component="img"
                src={product.imageUrl}
                alt={product.name}
                sx={{ width: "100%", height: 360, objectFit: "cover" }}
              />
            </Box>
          </Grid>

          {/* RIGHT: details */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2} sx={{ textAlign: "left", alignItems: "flex-start" }}>
              <Typography sx={{ fontSize: 13, color: "#6b6375" }}>
                Chef&apos;s Special
              </Typography>

              <>
                <Typography
                  sx={{
                    fontFamily: '"Playfair Display", serif',
                    fontWeight: 700,
                    fontSize: "56px",
                    lineHeight: "64px",
                    letterSpacing: "-1.12px",
                    color: "#470541",
                  }}
                >
                  {product.name}
                </Typography>

                <Box
                  sx={{
                    width: "306px",
                    height: "3px",
                    backgroundColor: "#FBBD34",
                    mt: 1.5,
                  }}
                />
              </>

              <Stack direction="row" spacing={2} alignItems="baseline">
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#470541",
                  }}
                >
                  ${total.toFixed(2)}
                </Typography>

                {hasDiscount && (
                  <Typography
                    sx={{
                      fontSize: 16,
                      color: "#6b6375",
                      textDecoration: "line-through",
                    }}
                  >
                    ${base.toFixed(2)}
                  </Typography>
                )}

                {hasDiscount && discountLabel && (
                  <Typography sx={{ fontSize: 13, color: "#2e7d32" }}>
                    {discountLabel}
                  </Typography>
                )}
              </Stack>

              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: "16px",
                  lineHeight: "20px",
                  letterSpacing: "0px",
                  verticalAlign: "middle",
                  color: "#524348",
                }}
              >
                {product.description}
              </Typography>

              <Stack direction="row" spacing={4} alignItems="center" sx={{ mt: 2 }}>
                <NumberSpinner
                  label="Quantity"
                  min={1}
                  max={99}
                  value={qty}
                  onChange={(value) => setQty(value)}
                />

                <Typography
                  sx={{
                    mt: 2,
                    fontFamily: "Plus Jakarta Sans",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                    letterSpacing: "1.6px",
                    textAlign: "center",
                    verticalAlign: "middle",
                    textTransform: "uppercase",
                    color: "#6B6375",
                  }}
                >
                  SERVING:{" "}
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: "Plus Jakarta Sans",
                      fontWeight: 600,
                      fontSize: "16px",
                      lineHeight: "24px",
                      letterSpacing: "1.6px",
                      textTransform: "uppercase",
                      color: "#470541",
                    }}
                  >
                    Large Silver Platter
                  </Typography>
                </Typography>
              </Stack>

              <Button
                variant="contained"
                sx={{
                  background: "#470541",
                  color: "#fff",
                  textTransform: "none",
                  px: 4,
                  py: 1.2,
                  fontWeight: 700,
                }}
                onClick={handleAddToCartClick}
              >
                ADD TO CART
              </Button>

              <Typography
                sx={{
                  mt: 1,
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: "16px",
                  lineHeight: "20px",
                  letterSpacing: "0px",
                  verticalAlign: "middle",
                  color: "#6B6375",
                }}
              >
                No return policy
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Add to Cart confirmation dialog */}
      <Dialog open={confirmOpen} onClose={handleConfirmNo} maxWidth="xs" fullWidth>
        <DialogTitle
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            fontSize: 22,
            textAlign: "center",
            color: "#470541",
          }}
        >
          Add to cart Selection
        </DialogTitle>
        <DialogContent>
          <Typography
            sx={{
              fontFamily: "Plus Jakarta Sans",
              fontSize: 14,
              textAlign: "center",
              color: "#524348",
              mt: 1,
            }}
          >
            Are you going to Add to cart
          </Typography>
        </DialogContent>
        <DialogActions
          sx={{
            px: 3,
            pb: 3,
            pt: 1,
            display: "flex",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={handleConfirmNo}
            sx={{
              borderColor: "#470541",
              color: "#470541",
              borderRadius: 0,
              px: 4,
              py: 0.8,
              fontSize: 14,
            }}
          >
            NO
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmYes}
            sx={{
              bgcolor: "#470541",
              "&:hover": { bgcolor: "#3b1636" },
              borderRadius: 0,
              px: 4,
              py: 0.8,
              fontSize: 14,
            }}
          >
            YES
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductDetailPage;
