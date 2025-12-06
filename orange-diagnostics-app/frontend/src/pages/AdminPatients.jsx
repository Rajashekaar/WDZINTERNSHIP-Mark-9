import React from "react";
import "./AdminPatients.css";
import { Link } from "react-router-dom";

export default function AdminPatients() {
  return (
    <div className="admin-page">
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
              <li className="active">Patients</li>
            </Link>

            <div className="logout">
              <button className="btn btn-outline-light w-100">Logout</button>
            </div>
          </ul>
        </nav>
      </aside>

     
        <main className="admin-patients">
        <h2 className="page-title ms-0">Patients Records</h2>

        <div className="patients-summary row">
          <div className="col-md-3 col-sm-6">
            <div className="summary-card blue">
              <h5>Total Patients</h5>
              <p>150</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card green">
              <h5>Active Patients</h5>
              <p>120</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card orange">
              <h5>New This Week</h5>
              <p>12</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="summary-card red">
              <h5>Inactive</h5>
              <p>18</p>
            </div>
          </div>
        </div>

        <div className="patients-table mt-4">
          <h4>Patient List</h4>
          <table className="table table-hover ms-0">
            <thead className="table-light">
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Age</th>
                <th>Contact</th>
                <th>Status</th>
               
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#P1001</td>
                <td>Raj</td>
                <td>Male</td>
                <td>21</td>
                <td>9876543210</td>
                <td>
                  <span className="badge bg-success">Active</span>
                </td>
                <td>
                  {/* <button className="btn btn-sm btn-outline-primary">View</button> */}
                </td>
              </tr>
              <tr>
                <td>#P1002</td>
                <td>Priya</td>
                <td>Female</td>
                <td>25</td>
                <td>9988776655</td>
                <td>
                  <span className="badge bg-warning text-dark">Pending</span>
                </td>
                <td>
                  {/* <button className="btn btn-sm btn-outline-secondary">View</button> */}
                </td>
              </tr>
              <tr>
                <td>#P1003</td>
                <td>Rahul</td>
                <td>Male</td>
                <td>30</td>
                <td>9900112233</td>
                <td>
                  <span className="badge bg-danger">Inactive</span>
                </td>
                <td>
                  {/* <button className="btn btn-sm btn-outline-secondary">View</button> */}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
      </div>
  );
}
