import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Select,
  MenuItem,
  Pagination,
  Divider,
  Slider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { getData, postData } from "../../Axios/axios";
import { useNavigate } from "react-router-dom";

const headerFont = { fontFamily: "Aleo, serif" };

const ProductCard = ({ p, onAdd }) => {
  const navigate = useNavigate();

  const handleImageOrTitleClick = () => {
    navigate(`/product/${p.id}`);
  };

  const handleAddClick = () => {
    const token = localStorage.getItem("token");

    if (token) {
      onAdd?.(p);
    } else {
      navigate("/login");
    }
  };

  return (
    <Box
      sx={{
        background: "#fff",
        borderRadius: 1,
        boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
        overflow: "hidden",
      }}
    >
      <Box
        component="img"
        src={p.imageUrl}
        alt={p.name}
        onClick={handleImageOrTitleClick}
        sx={{ width: "100%", height: 200, objectFit: "cover", cursor: "pointer" }}
      />

      <Box sx={{ p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography
            sx={{ fontFamily: "Aleo, serif", fontWeight: 700, cursor: "pointer" }}
            onClick={handleImageOrTitleClick}
          >
            {p.name}
          </Typography>
        </Stack>

        <Typography sx={{ color: "#6b6375", fontSize: 13, mt: 1, height: 40, overflow: "hidden" }}>
          {p.description}
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          sx={{ mt: 2, justifyContent: "space-between" }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
            ${Number(p.basePrice).toFixed(0)}
          </Typography>

          <Button
            variant="contained"
            onClick={handleAddClick}
            sx={{
              background: "#470541",
              color: "#fff",
              textTransform: "none",
              py: 0.6,
              px: 2,
              fontSize: 12,
            }}
          >
            ADD TO CART
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default function SweetsPage() {
  const navigate = useNavigate();
  const [categoryId, setCategoryId] = useState(1); // 1 = Indian Food, 2 = Indian Sweets, 3 = Indian Snacks
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const [sortBy, setSortBy] = useState("featured");
  const [search, setSearch] = useState("");

  const [preferences, setPreferences] = useState({
    vegan: false,
    vegetarian: false,
    non_veg: false,
  });

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [priceRange, setPriceRange] = useState([0, 1000]);

  // Sub category is products themselves
  const [selectedSubProductId, setSelectedSubProductId] = useState(null);

  // dialog state for add-to-cart confirmation
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingProduct, setPendingProduct] = useState(null);

  useEffect(() => {
    const fetchMinMax = async () => {
      try {
        const cheapest = await getData(
          `/products/filter?categoryId=${categoryId}&limit=1&sortBy=price_asc`
        );
        const expensive = await getData(
          `/products/filter?categoryId=${categoryId}&limit=1&sortBy=price_desc`
        );
        const cheap = Array.isArray(cheapest)
          ? cheapest[0]
          : cheapest?.data?.rows?.[0] || cheapest?.rows?.[0];
        const exp = Array.isArray(expensive)
          ? expensive[0]
          : expensive?.data?.rows?.[0] || expensive?.rows?.[0];
        const min = cheap ? Number(cheap.basePrice || 0) : 0;
        const max = exp ? Number(exp.basePrice || 1000) : 1000;
        setMinPrice(min);
        setMaxPrice(max);
        setPriceRange([min, max]);
      } catch (e) {
        console.error(e);
      }
    };
    fetchMinMax();
  }, [categoryId]);

  const buildQuery = () => {
    const q = { page, limit, categoryId, sortBy };
    if (search) q.search = search;

    const selectedPref = Object.keys(preferences).find((k) => preferences[k]);
    if (selectedPref) q.preference = selectedPref;

    if (priceRange[0] !== undefined) q.minPrice = priceRange[0];
    if (priceRange[1] !== undefined) q.maxPrice = priceRange[1];
    return q;
  };

  const fetchProducts = async () => {
    try {
      const q = buildQuery();
      const searchParams = new URLSearchParams(q).toString();
      const res = await getData(`/products/filter?${searchParams}`);
      const data = Array.isArray(res) ? res : res?.data || res;
      setProducts(data.rows || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, sortBy, categoryId]);

  const applyFilters = () => {
    setPage(1);
    fetchProducts();
  };

  const clearFilters = () => {
    setPreferences({ vegan: false, vegetarian: false, non_veg: false });
    setPriceRange([minPrice, maxPrice]);
    setSearch("");
    setPage(1);
    setSortBy("featured");
    setCategoryId(1); // reset to Indian Food
    setSelectedSubProductId(null);
    fetchProducts();
  };

  // wrapper used by ProductCard; first open dialog
  const onAddToCart = (product) => {
    setPendingProduct(product);
    setConfirmOpen(true);
  };

  const handleConfirmNo = () => {
    setConfirmOpen(false);
    setPendingProduct(null);
  };

  const handleConfirmYes = async () => {
    if (!pendingProduct) {
      setConfirmOpen(false);
      return;
    }

    try {
      await postData("/cart", {
        productId: pendingProduct.id,
        variantId: null,
        quantity: 1,
      });
      alert(`${pendingProduct.name} added to cart`);
    } catch (e) {
      console.error(e);
      alert("Failed to add to cart");
    } finally {
      setConfirmOpen(false);
      setPendingProduct(null);
    }
  };

  const totalPages = Math.max(1, Math.ceil((total || 0) / limit));

  // Visible products depending on sub category (product) selection
  const visibleProducts = selectedSubProductId
    ? products.filter((p) => p.id === selectedSubProductId)
    : products;

  return (
    <Container maxWidth="xl" sx={{ py: 9 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Box sx={{ border: "1px solid #eee", p: 3 }}>
            <Typography
              sx={{ ...headerFont, fontWeight: 700, fontSize: 20, mb: 1 }}
            >
              Filters
            </Typography>

            {/* Category */}
            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>Category</Typography>
              <FormGroup>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={categoryId === 1}
                      onChange={(e) => {
                        if (e.target.checked) setCategoryId(1);
                        else setCategoryId(1);
                        setSelectedSubProductId(null);
                      }}
                    />
                  }
                  label="Indian Food"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={categoryId === 2}
                      onChange={(e) => {
                        if (e.target.checked) setCategoryId(2);
                        else setCategoryId(1);
                        setSelectedSubProductId(null);
                      }}
                    />
                  }
                  label="Indian Sweets"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={categoryId === 3}
                      onChange={(e) => {
                        if (e.target.checked) setCategoryId(3);
                        else setCategoryId(1);
                        setSelectedSubProductId(null);
                      }}
                    />
                  }
                  label="Indian Snacks"
                />
              </FormGroup>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Sub Category – products themselves */}
            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>
                Sub Category
              </Typography>
              <FormGroup>
                {products.length === 0 && (
                  <Typography
                    sx={{ fontSize: 12, color: "#888", fontStyle: "italic" }}
                  >
                    No products
                  </Typography>
                )}
                {products.map((p) => (
                  <FormControlLabel
                    key={p.id}
                    control={
                      <Checkbox
                        checked={selectedSubProductId === p.id}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedSubProductId(p.id);
                          } else {
                            setSelectedSubProductId(null);
                          }
                        }}
                      />
                    }
                    label={p.name}
                  />
                ))}
              </FormGroup>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>
                Price Range
              </Typography>
              <Stack spacing={1} sx={{ px: 1 }}>
                <Slider
                  value={priceRange}
                  onChange={(_, value) => {
                    const [min, max] = value;
                    setPriceRange([min, max]);
                  }}
                  min={minPrice}
                  max={maxPrice}
                  step={1}
                  marks={[
                    { value: minPrice, label: `$${minPrice}` },
                    { value: maxPrice, label: `$${maxPrice}` },
                  ]}
                  sx={{ color: "#470541" }}
                />
              </Stack>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>
                Preference
              </Typography>
              <FormGroup>
                {Object.keys(preferences).map((k) => (
                  <FormControlLabel
                    key={k}
                    control={
                      <Checkbox
                        checked={preferences[k]}
                        onChange={(e) =>
                          setPreferences((s) => ({ ...s, [k]: e.target.checked }))
                        }
                      />
                    }
                    label={
                      k === "non_veg"
                        ? "Non-Veg"
                        : k.charAt(0).toUpperCase() + k.slice(1)
                    }
                  />
                ))}
              </FormGroup>
            </Box>

            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#470541",
                  fontSize: "12px",
                  height: "32px",
                  minHeight: "40px",
                  px: 2,
                  py: 1,
                }}
                onClick={applyFilters}
              >
                APPLY FILTERS
              </Button>
              <Button variant="outlined" onClick={clearFilters}>
                CLEAR
              </Button>
            </Stack>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 9 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="left"
            sx={{ mb: 2 }}
          >
            <Box>
              <Typography
                sx={{
                  fontFamily: "Aleo, serif",
                  fontWeight: 700,
                  fontSize: { xs: 28, md: 32 },
                  color: "#470541",
                  lineHeight: 1,
                  letterSpacing: "-0.5px",
                  textAlign: "left",
                }}
              >
                Amrutha Indian Food Items
              </Typography>

              <Typography
                sx={{
                  color: "#6b6375",
                  mt: 1,
                  maxWidth: 700,
                  fontSize: 14,
                  lineHeight: "20px",
                  textAlign: "left",
                }}
              >
                From sunrise Indian food items to royal evening feasts, explore our
                full range of handcrafted culinary delights and traditional South
                Indian signatures.
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ ml: 2 }}
            >
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                size="small"
                sx={{
                  width: 180,
                  height: 38,
                  borderRadius: 0,
                  ".MuiSelect-select": {
                    py: 0.5,
                    display: "flex",
                    alignItems: "center",
                    fontSize: 14,
                  },
                  ".MuiOutlinedInput-notchedOutline": { borderColor: "#e6dbe2" },
                }}
              >
                <MenuItem value="featured">Featured</MenuItem>
                <MenuItem value="price_asc">Price: Low to High</MenuItem>
                <MenuItem value="price_desc">Price: High to Low</MenuItem>
              </Select>
            </Stack>
          </Stack>

          <Grid container spacing={3}>
            {visibleProducts.map((p) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={p.id}>
                <ProductCard p={p} onAdd={onAddToCart} />
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              width: "100%",
              mt: 4,
            }}
          >
            <Pagination
              count={totalPages}
              page={page}
              onChange={(e, v) => setPage(v)}
              color="primary"
              sx={{
                "& .MuiPaginationItem-root": {
                  minWidth: 36,
                  height: 36,
                  borderRadius: 0,
                  fontSize: 14,
                },
                "& .MuiPaginationItem-page.Mui-selected": {
                  bgcolor: "#470541",
                  color: "#fff",
                },
              }}
            />
          </Box>
        </Grid>
      </Grid>

      {/* Add to cart Selection dialog */}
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
    </Container>
  );
}
