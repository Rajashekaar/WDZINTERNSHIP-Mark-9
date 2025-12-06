import React, { useState } from "react";
import "../styles/customerReports.css";

export default function CustomerReports() {
  const [search, setSearch] = useState("");

  const reports = [
    { id: 1, name: "Complete Blood Count", date: "2025-01-10", file: "/reports/cbc.pdf" },
    { id: 2, name: "Lipid Profile", date: "2025-01-05", file: "/reports/lipid.pdf" },
    { id: 3, name: "Thyroid Test", date: "2025-01-02", file: "/reports/thyroid.pdf" },
  ];

  const filteredReports = reports.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="reports-container">
      <h2 className="reports-title">My Checkup Reports</h2>

      <div className="report-search">
        <input
          type="text"
          placeholder="Search reports..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="reports-list">
        {filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <div className="report-card" key={report.id}>
              <div>
                <h3>{report.name}</h3>
                <p>Date: {report.date}</p>
              </div>

              <a href={report.file} download className="download-btn">
                Download
              </a>
            </div>
          ))
        ) : (
          <p className="no-report">No reports found</p>
        )}
      </div>
    </div>
  );
}
