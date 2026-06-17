import React from "react";
import { Box, Container, IconButton, Toolbar, Typography, Button, Stack } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import { useNavigate } from "react-router-dom";

const topAddressStyle = {
    fontFamily: "Aleo, serif",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "16px",
    lineHeight: "24px",
    letterSpacing: "0px",
    verticalAlign: "middle",
    color: "#ffffff",
};

const authLinkStyle = {
    fontFamily: "Aleo, serif",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "16px",
    lineHeight: "20px",
    letterSpacing: "0px",
    verticalAlign: "middle",
    color: "#ffffff",
    textTransform: "uppercase",
    cursor: "pointer",
};

const headerFont = {
    fontFamily: "Aleo, serif",
    fontWeight: 600,
    fontStyle: "normal",
    fontSize: "16px",
    lineHeight: "24px",
    letterSpacing: "0px",
    verticalAlign: "middle",
};

const TopBar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    return (

        <Box sx={{ bgcolor: "#470541", color: "#fff", py: 0.5 }}>
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{ minHeight: 32, px: 0, display: "flex", alignItems: "center" }}>
                    <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" } }}>
                        <Typography component="span" sx={{ color: "#fff", fontSize: 13 }}>
                            +1 443-251-9453
                        </Typography>
                    </Box>

                    <Box sx={{ flex: 1, textAlign: "center", display: { xs: "none", md: "block" } }}>
                        <Typography component="span" sx={topAddressStyle}>
                            8720 Baltimore National Pike, Ellicott City, MD 21042
                        </Typography>
                    </Box>

                    <Box sx={{ flex: 1, display: "flex", justifyContent: { xs: "center", md: "flex-end" } }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                            {user ? (
                                <Typography component="span" sx={authLinkStyle} >
                                    {user.name}
                                </Typography>
                            ) : (
                                <>
                                    <Typography component="span" sx={authLinkStyle} onClick={() => navigate("/login")}>
                                        LOGIN
                                    </Typography>

                                    <Typography component="span" sx={authLinkStyle} onClick={() => navigate("/register")}>
                                        CREATE ACCOUNT
                                    </Typography>
                                </>
                            )}
                        </Stack>
                    </Box>
                </Toolbar>
            </Container>
        </Box>
    );
};

const MainBar = () => {
    const navigate = useNavigate();

    return (
        <Box sx={{ bgcolor: "#FCF9F8F2", borderBottom: "1px solid #D6C1C733" }}>
            <Container maxWidth="lg">
                <Toolbar
                    disableGutters
                    sx={{ minHeight: 72, px: 0, display: "flex", justifyContent: "space-between" }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <IconButton color="inherit" sx={{ display: { md: "none" } }} aria-label="menu">
                            <MenuIcon />
                        </IconButton>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer" }} onClick={() => navigate("/")}>
                            <Box
                                component="img"
                                src="/Images/logo.svg"
                                alt="logo"
                                sx={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
                            />
                        </Box>

                        <Stack direction="row" spacing={3} sx={{ ml: 3, display: { xs: "none", md: "flex" } }}>
                            <Button disableRipple sx={{ color: "#470541", textTransform: "none", ...headerFont }} onClick={() => navigate("/")}>HOME</Button>
                            <Button disableRipple sx={{ color: "#470541", textTransform: "none", ...headerFont }} onClick={() => navigate("/indian-food-items")}>INDIAN FOOD ITEMS</Button>
                            <Button disableRipple sx={{ color: "#470541", textTransform: "none", ...headerFont }} onClick={() => navigate("/indian-snacks")}>INDIAN SNACKS</Button>
                            <Button disableRipple sx={{ color: "#470541", textTransform: "none", ...headerFont }} onClick={() => navigate("/indian-sweets")}>INDIAN SWEETS</Button>
                            <Button disableRipple sx={{ color: "#470541", textTransform: "none", ...headerFont }} onClick={() => navigate("/indian-about")}>ABOUT</Button>
                            <Button disableRipple sx={{ color: "#470541", textTransform: "none", ...headerFont }} onClick={() => navigate("/indian-contact")}>CONTACT</Button>
                        </Stack>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton aria-label="cart" sx={{ color: "#470541" }} onClick={() => navigate("/cart")}>
                            <ShoppingCartOutlinedIcon />
                        </IconButton>
                        <IconButton aria-label="account" sx={{ color: "#470541" }} onClick={() => navigate("/account")}>
                            <PersonOutlineOutlinedIcon />
                        </IconButton>
                    </Box>
                </Toolbar>
            </Container>
        </Box>
    );
};

const Header = () => {
    return (
        <Box component="header" sx={{ width: "100%" }}>
            <TopBar />
            <MainBar />
        </Box>
    );
};

export default Header;