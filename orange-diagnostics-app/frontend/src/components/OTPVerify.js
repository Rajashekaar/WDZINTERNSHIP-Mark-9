import React, { useState } from "react";
import { verifyOTP } from "../api";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function OTPVerify() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("pendingUser"));
    try {
      const res = await verifyOTP({ ...user, otp });
      if (res.data.success) {
        alert("Registration successful!");
        localStorage.removeItem("pendingUser");
        navigate("/login");
      }
    } catch (error) {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="auth-container">
      <h2 className="text-center text-warning mb-4">Verify OTP</h2>
      <form onSubmit={handleVerify} className="auth-form">
        <input
          type="text"
          placeholder="Enter OTP"
          required
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />
        <button type="submit" className="btn btn-warning text-white fw-semibold">
          Verify
        </button>
      </form>
    </div>
  );
}

export default OTPVerify;
