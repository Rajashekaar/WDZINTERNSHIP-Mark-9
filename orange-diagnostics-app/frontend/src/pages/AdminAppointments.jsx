import React from "react";
import "./AdminAppointments.css";
import { Link } from "react-router-dom";

export default function AdminAppointments() {
  return (
    <div className="admin-dashboard">
      <aside className="sidebar">
        <h2 className="logo">DiagnoCare</h2>
        <nav>
          <ul>
            <Link className="nav-link" to="/admin">
              <li>Dashboard</li>
            </Link>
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
              <button className="btn btn-outline-light w-100">Logout</button>
            </div>
          </ul>
        </nav>
      </aside>

      <main className="admin-appointments ms-0">
        <h2 className="page-title">Appointments</h2>

        <div className="appointments-summary row">
          <div className="col-md-3 col-sm-6">
            <div className="summary-card total">
              <h5>📅 Total Appointments</h5>
              <p>1</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card completed">
              <h5>✅ Completed</h5>
              <p>1</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card pending">
              <h5>⏳ Pending</h5>
              <p>1</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card cancelled">
              <h5>❌ Cancelled</h5>
              <p>1</p>
            </div>
          </div>
        </div>

        <div className="appointments-table mt-4">
          <h4>Upcoming Appointments</h4>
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
                  <span className="badge bg-warning text-dark">Pending</span>
                </td>
              </tr>
              <tr>
                <td>Ravi</td>
                <td>09 Nov 2025</td>
                <td>9:00 AM</td>
                <td>ECG</td>
                <td>
                  <span className="badge bg-success">Completed</span>
                </td>
              </tr>
              <tr>
                <td>John</td>
                <td>08 Nov 2025</td>
                <td>11:00 AM</td>
                <td>X-Ray</td>
                <td>
                  <span className="badge bg-danger">Cancelled</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
