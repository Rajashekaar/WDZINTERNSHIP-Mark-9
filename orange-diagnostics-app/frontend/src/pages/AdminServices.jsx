import React from "react";
import "./AdminServices.css";
import { Link } from "react-router-dom";

export default function AdminServices() {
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

      <main className="admin-services ms-0">
        <h2 className="page-title">Services Management</h2>

        <div className="services-summary row">
          <div className="col-md-3 col-sm-6">
            <div className="summary-card">
              <h5>🧪 Total Tests</h5>
              <p>999</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card">
              <h5>🆕 New Tests Added</h5>
              <p>3</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card">
              <h5>💲 Popular Test</h5>
              <p>X-Ray</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card">
              <h5>💰 Total Revenue</h5>
              <p>₹1,00,000</p>
            </div>
          </div>
        </div>

        <div className="services-table mt-4">
          <div className="d-flex justify-content-between align-items-center">
            <h4>Available Diagnostic Services</h4>
            <div className="button-group gap-2 d-flex">
              <button className="btn btn-primary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-plus-square-fill"
                  viewBox="0 0 16 16"
                >
                  <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm6.5 4.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3a.5.5 0 0 1 1 0" />
                </svg>
              </button>
              <button className="btn btn-primary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-pencil-square"
                  viewBox="0 0 16 16"
                >
                  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                  <path
                    fill-rule="evenodd"
                    d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
                  />
                </svg>
              </button>
            </div>
          </div>

          <table className="table table-hover mt-3 ms-0">
            <thead className="table-light">
              <tr>
                <th>Service Name</th>
                <th>Category</th>
                <th>Price (₹)</th>
                <th>Estimated Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Complete Blood Count </td>
                <td>Pathology</td>
                <td>500</td>
                <td>2 hrs</td>
                <td>
                  <span className="badge bg-success">Active</span>
                </td>
              </tr>
              <tr>
                <td>ECG</td>
                <td>Cardiology</td>
                <td>800</td>
                <td>30 mins</td>
                <td>
                  <span className="badge bg-success">Active</span>
                </td>
              </tr>
              <tr>
                <td>X-Ray</td>
                <td>Radiology</td>
                <td>600</td>
                <td>45 mins</td>
                <td>
                  <span className="badge bg-warning text-dark">Limited</span>
                </td>
              </tr>
              <tr>
                <td>CT Scan</td>
                <td>Radiology</td>
                <td>2500</td>
                <td>3 hrs</td>
                <td>
                  <span className="badge bg-danger">Unavailable</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
