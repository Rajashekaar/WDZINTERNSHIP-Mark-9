

import React, { useState } from "react";
import "../styles/CheckoutPage.css";

const CheckoutPage = () => {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [payment, setPayment] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleCustomerChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Customer Info:", customer);
    console.log("Payment Info:", payment);
    alert("Order Placed Successfully!");
  };

  return (
    <div className="checkout-container">
      <h2>Patient Details</h2>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>PLease Add Your Details</h3>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={customer.name}
            onChange={handleCustomerChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={customer.email}
            onChange={handleCustomerChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={customer.phone}
            onChange={handleCustomerChange}
            required
          />
          <textarea
            name="address"
            placeholder="Address"
            value={customer.address}
            onChange={handleCustomerChange}
            required
          />
        </div>

      
        <button type="submit" className="checkout-btn">
          Place Order
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
