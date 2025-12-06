import React from "react";
import { Link } from "react-router-dom";
import "./AdminReports.css";

export default function AdminReports() {
  return (
    <div className="admin-layout">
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
              <li className="active">Reports</li>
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

      <div className="admin-reports ">
        <h2 className="page-title">Reports Management</h2>

        <div className="reports-summary row">
          <div className="col-md-3 col-sm-6">
            <div className="summary-card">
              <h5>📋 Total Reports</h5>
              <p>10</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card">
              <h5>🧾 Pending Reports</h5>
              <p>2</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card">
              <h5>✅ Completed</h5>
              <p>8</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card">
              <h5>📅 Today’s Reports</h5>
              <p>3</p>
            </div>
          </div>
        </div>

        <div className="reports-table mt-5">
          <h4 className="ms-3 p-3">Recent Diagnostic Reports</h4>
          <table className="table table-hover ms-4">
            <thead className="table-light">
              <tr>
                <th>Report ID</th>
                <th>Patient Name</th>
                <th>Test Type</th>
                <th>Date</th>
                <th>Status</th>
                <th>Upload CX Report</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>RPT1023</td>
                <td>Raj</td>
                <td>Blood Test</td>
                <td>07 Nov 2025</td>
                <td>
                  <span className="badge bg-success">Completed</span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-primary">Upload</button>
                </td>
              </tr>

              <tr>
                <td>RPT1024</td>
                <td>Kiran</td>
                <td>Urine Test</td>
                <td>08 Nov 2025</td>
                <td>
                  <span className="badge bg-warning text-dark">Pending</span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-primary">Upload</button>
                </td>
              </tr>

              <tr>
                <td>RPT1025</td>
                <td>Sneha</td>
                <td>X-Ray</td>
                <td>08 Nov 2025</td>
                <td>
                  <span className="badge bg-danger">Delayed</span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-primary">Upload</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
