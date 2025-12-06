import React, { useState } from "react";
import "./AdminDash.css";
import { Link } from "react-router-dom";



export default function AdminDash() {
  return (
    <div className="admin-container">
      <aside className="sidebar">
        <h2 className="logo">DiagnoCare</h2>
        <nav>
          <ul>
            <li>Dashboard</li>
            <Link className="nav-link" to="/adminappointments">
              <li>Appointments</li>
            </Link>

            <Link className="nav-link" to="/adminservices">
              <li>Services</li>
            </Link>

             <Link className="nav-link" to="/adminreports">
              <li>Reports</li>
            </Link>

            <Link className="nav-link" to="/adminpatients">
              <li>Patients</li>
            </Link>
           

            <div className="logout">
              <button className="btn btn-outline-light">Logout</button>
            </div>
          </ul>
        </nav>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <h1 className="AD ">Admin Dashboard</h1>
        </header>

        <section className="cards">
          <div className="card blue">
            <icon className="icons">👤</icon>
            <h4> Patients</h4>
            <p>1</p>
          </div>

          <div className="card bg-success text-white">
            <icon className="icons"> 📅</icon>

            <h4> Appointments</h4>
            <p>1</p>
          </div>

          <div className="card bg-warning text-dark  ">
            <icon className="icons">📋</icon>
            <h4> Pending Reports </h4>
            <p>1</p>
          </div>

          <div className="card bg-danger text-white">
            <icon className="icons">💰</icon>
            <h4> Revenue</h4>
            <p>1</p>
          </div>
        </section>

        <div className="container-admin bg-light h-25 rounded">
          <h2 className="appo-data">Upcoming Appointments</h2>
          <table className="table table-hover align-middle ms-0">
            <thead className="table-light">
              <tr>
                <th>Patient Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Test Type</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Raj</td>
                <td>10 Nov 2025</td>
                <td>10:30 AM</td>
                <td>Blood Test</td>
                <td>
                 
                </td>
              </tr>
              
            </tbody>
          </table>
        </div>
          <div className="container-admin bg-light h-25 rounded">
          <h2 className="appo-data">Recent Patients</h2>
          <table className="table table-hover ms-0">
            <thead className="table-light"> 
              <tr>
                <th>Patient Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Last Visit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody >
              <tr>
                <td>Raj</td>
                <td>30</td>
                <td>Male</td>
                <td>10 Nov 2025</td>
                <td>Active</td>
              </tr>
             
            </tbody>
          </table>  
        </div>
      </div>
    </div>
  );
}