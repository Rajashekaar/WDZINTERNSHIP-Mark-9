import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/Login";
import OTPVerify from "./components/OTPVerify";
import Dashboard from "./components/Dashboard";
import "./styles/main.css";
import LabTests from "./components/LabTests";
// import Checkup from "./components/Checkup";

function App() {
  return (
    <Router>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify" element={<OTPVerify />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/labtests" element={<LabTests />} />
          {/* <Route path="/checkup" element={<Checkup />} /> */}
        </Routes>
        <Footer />
      
    </Router>
  );
}

export default App;
