import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "../Components/Layout/Layout";
import Home from "../Pages/Home/Home";
import Food from "../Pages/Food/Food";
import FoodPage from "../Pages/Food/Food";
import SnacksPage from "../Pages/Snacks/Snacks";
import SweetsPage from "../Pages/Sweets/Sweets";
import LoginPage from "../Pages/Login/Login";
import RegisterPage from "../Pages/Register/Regsiter";
import ForgotPasswordPage from "../Pages/ForgotPassword/Forgot-password";
import ResetPasswordPage from "../Pages/Reset-Password/ResetPassword";
import ProductDetailPage from "../Pages/ProductDetail/ProductDetail";
import CartPage from "../Pages/Cart/Cart";
import CheckoutPage from "../Pages/Checkout/Checkout";
import OrderSuccess from "../Pages/OrderSucess/OrderSucess";
import AccountPage from "../Pages/Account/Account";
import AccountSecurity from "../Pages/Security/Security";
import OrderHistory from "../Pages/Orderhistory/OrderHistory";
import AccountAddresses from "../Pages/Addresses/Addresses";
import AccountNotifications from "../Pages/Notifications/Notifications";
import Contact from "../Pages/Contact/Contact";
import About from "../Pages/About/About";

const AppRouter = () => {


    return (
        <BrowserRouter>
            <Routes>



                <Route path="/" element={<AppLayout />} >
                    <Route index element={<Home />} />
                    <Route path="dashboard" element={<Home />} />
                    <Route path="indian-food-items" element={<FoodPage />} />
                    <Route path="indian-snacks" element={<SnacksPage />} />
                    <Route path="indian-sweets" element={<SweetsPage />} />
                    <Route path="login" element={<LoginPage />} />
                    <Route path="register" element={<RegisterPage />} />
                    <Route path="forgot-password" element={<ForgotPasswordPage />} />
                    <Route path="reset-password" element={<ResetPasswordPage />} />
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/order-success/:orderNumber" element={<OrderSuccess />} />

                    <Route path="account" element={<AccountPage />} />
                    <Route path="account/profile" element={<AccountPage />} />
                    <Route path="account/security" element={<AccountSecurity />} />
                    <Route path="account/orders" element={<OrderHistory />} />
                    <Route path="account/addresses" element={<AccountAddresses />} />
                    <Route path="/account/notifications" element={<AccountNotifications />} />


                    <Route path="/indian-contact" element={<Contact />} />

                    <Route path="/indian-about" element={<About />} />
                </Route>


            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;