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
import DiagnocareAbout from "./components/About";
import CustomerReports from "./components/CustomerReports";
import CustomerBookings from "./components/CustomerBookings";
import CheckoutPage from "./components/CheckoutPage";

// import AdminDash from "./pages/AdminDash";
// import AdminAppointments from "./pages/AdminAppointments";
// import AdminPatients from "./pages/AdminPatients";
// import AdminReports from "./pages/AdminReports";
// import AdminServices from "./pages/AdminServices";



function App() {
  return (
    <Router>
      <div className="app-root d-flex flex-column min-vh-100">
        <Header />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify" element={<OTPVerify />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/labtests" element={<LabTests />} />
            {/* <Route path="/checkup" element={<Checkup />} /> */}
            <Route path="/About" element={<DiagnocareAbout />} />
            <Route path="/Reports" element={<CustomerReports />} />
            <Route path="/Bookings" element={<CustomerBookings />} />
            <Route path="/Checkout" element={<CheckoutPage />} />
            {/* <Route path="/Admin" element={<AdminDash />} />
            <Route path="/AdminAppointments" element={<AdminAppointments />} />
             <Route path="/AdminPatients" element={<AdminPatients />} />
              <Route path="/AdminReports" element={<AdminReports />} />
               <Route path="/AdminServices" element={<AdminServices />} /> */}
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
