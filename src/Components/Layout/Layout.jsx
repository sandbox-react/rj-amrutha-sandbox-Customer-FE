
import React from "react";
import { Box, Container } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";


const AppLayout = () => {
    return (
        <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <Header />
            <Box component="main" sx={{ flex: 1, bgcolor: "#fff" }}>
                <Container maxWidth="lg">
                    <Outlet />
                </Container>
            </Box>
            <Footer />
        </Box>
    );
};

export default AppLayout;


