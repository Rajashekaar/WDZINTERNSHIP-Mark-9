import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api/auth",
});

export const sendOTP = (email) => API.post("/send-otp", { email });
export const verifyOTP = (data) => API.post("/verify-otp", data);
export const loginUser = (data) => API.post("/login", data);
