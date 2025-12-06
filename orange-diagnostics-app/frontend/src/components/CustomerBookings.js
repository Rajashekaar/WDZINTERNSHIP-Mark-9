

import React, { useState } from "react";
import "../styles/CustomerBookings.css";

export default function CustomerBookings() {
  const [search, setSearch] = useState("");

  const allBookings = [
    {
      id: 1,
      testName: "Vitamin D Test",
      lab: "Orang Health Lab - Hyderabad",
      date: "2025-01-25",
      time: "10:00 AM",
      status: "Upcoming",
    },
    {
      id: 2,
      testName: "Lipid Profile Test",
      lab: "Orang Health Lab - Chennai",
      date: "2025-01-27",
      time: "09:30 AM",
      status: "Upcoming",
    },
    {
      id: 3,
      testName: "CBC Test",
      lab: "Orang Health Lab - Bangalore",
      date: "2025-02-01",
      time: "11:00 AM",
      status: "Upcoming",
    },
  ];

  const filtered = allBookings.filter((b) =>
    b.testName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="upcoming-container">
      <h2 className="upcoming-title">My Upcoming Bookings</h2>

      <div className="upcoming-search">
        <input
          type="text"
          placeholder="Search upcoming tests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="upcoming-list">
        {filtered.length > 0 ? (
          filtered.map((booking) => (
            <div className="upcoming-card" key={booking.id}>
              <div className="upcoming-left">
                <h3>{booking.testName}</h3>
                <p>{booking.lab}</p>
                <p>
                  <strong>Date:</strong> {booking.date}
                </p>
                <p>
                  <strong>Time:</strong> {booking.time}
                </p>
              </div>

              
            </div>
          ))
        ) : (
          <p className="no-booking">No upcoming bookings found</p>
        )}
      </div>
    </div>
  );
}
