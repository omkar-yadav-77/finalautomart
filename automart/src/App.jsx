import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import CarDetails from "./pages/Cardetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SellCar from "./pages/SellCar";
import AdminDashboard from "./pages/admin/DashBoard";
import Sold from "./pages/admin/Sold";
import Users from "./pages/admin/Users";
import AdminCars from "./pages/admin/Cars";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cardetails/:id" element={<CarDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/sell" element={<SellCar />} />

        {/* Admin Pages */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/sold" element={<Sold />} />
        <Route path="/admin/cars" element={<AdminCars />} />
        <Route path="/admin/users" element={<Users />} />
      </Routes>
    </Router>
  );
}

export default App;
