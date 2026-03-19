
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState, useEffect } from "react"
import Header from "./Compnents/Header";
import Login from "./Compnents/Login";
import Register from "./Compnents/Register";
import AddProduct from "./Compnents/AddProduct";
import AllProducts from "./Compnents/AllProducts";
import Home from "./Compnents/Home";
import Product from "./Compnents/Product";
import Features from "./Compnents/features";
import Marketplace from "./Compnents/Marketplace";
import AboutCompany from "./Compnents/AboutCompany";
import Cart from "./Compnents/Cart";
import Checkout from "./Compnents/Checkout";
import OrderConfirmation from "./Compnents/OrderConfirmation";
import MyOrders from "./Compnents/MyOrders";
import MyProfile from "./Compnents/MyProfile";
import AdminDashboard from "./Compnents/AdminDashboard";
import Chatbot from "./Compnents/Chatbot";
import Payment from "./Compnents/Payment";
// import Home from './Compnents/Home'

function App() {
  const [role, setRole] = useState(localStorage.getItem('role') || '');

  // Sync role with localStorage whenever it changes
  useEffect(() => {
    if (role) {
      localStorage.setItem('role', role);
    } else {
      localStorage.removeItem('role');
    }
  }, [role]);

  return (
    <>
      <BrowserRouter>
        <Header role={role} setRole={setRole} />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} /> 
          <Route path="/login" element={<Login setRole={setRole} />} />
          <Route path="/products" element={<AllProducts/>} />
          <Route path="/product/:id"  element={<Product/>} />
          <Route path="/features" element={<Features/>} />
          <Route path="/marketPlace" element={<Marketplace/>} />
          <Route path="/aboutCompany" element={<AboutCompany/>} />
          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/my-profile" element={<MyProfile />} />

             <Route path="/payment/:orderId" element={<Payment />} />
             
            
          {/* Add role-specific routes */}
          
          {role === 'seller' && (
             
            <Route path="/sell" element={<AddProduct/>} />
             
          )}
          
          {role === 'admin' && (
            <>
              <Route path="/sell" element={<AddProduct/>} />
              <Route path="/admin" element={<AdminDashboard />} />
            </>
          )}
        </Routes>
        <Chatbot />
      </BrowserRouter>
    </>
  )
}

export default App


