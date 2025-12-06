import React, { useState, useContext } from "react";
import "../styles/searchModal.css";
import { CartContext } from "../context/CartContext";


function SearchModal({ onClose }) {
  const { addToCart } = useContext(CartContext);
  const testList = [
    {
      name: "Complete Blood Count (CBC)",
      aka: "Blood Test | CBC | Haemoglobin Test",
      reports: "6 hours",
      count: "24 tests included",
      oldPrice: "₹420",
      newPrice: "₹350"
    },
    {
      name: "Liver Function Test (LFT)",
      aka: "Liver Profile | Hepatic Panel",
      reports: "8 hours",
      count: "11 tests included",
      oldPrice: "₹899",
      newPrice: "₹650"
    },
    {
      name: "Kidney Function Test (KFT)",
      aka: "Renal Panel | Creatinine | Urea",
      reports: "6 hours",
      count: "10 tests included",
      oldPrice: "₹799",
      newPrice: "₹599"
    },
    {
      name: "Thyroid Profile (T3, T4, TSH)",
      aka: "Thyroid Function Test | TFT",
      reports: "6 hours",
      count: "3 tests included",
      oldPrice: "₹599",
      newPrice: "₹450"
    },
    {
      name: "Blood Sugar Test (FBS)",
      aka: "Fasting Sugar | Glucose Test",
      reports: "2 hours",
      count: "1 test included",
      oldPrice: "₹120",
      newPrice: "₹90"
    },
    {
      name: "Vitamin D Test",
      aka: "25-Hydroxy Vitamin D",
      reports: "10 hours",
      count: "1 test included",
      oldPrice: "₹1600",
      newPrice: "₹999"
    },
    {
      name: "Vitamin B12 Test",
      aka: "Cobalamin Test",
      reports: "8 hours",
      count: "1 test included",
      oldPrice: "₹900",
      newPrice: "₹600"
    },
    {
      name: "Lipid Profile",
      aka: "Cholesterol Test | HDL | LDL",
      reports: "6 hours",
      count: "8 tests included",
      oldPrice: "₹900",
      newPrice: "₹650"
    },
    {
      name: "Iron Deficiency Profile",
      aka: "Iron | Ferritin | TIBC",
      reports: "8 hours",
      count: "6 tests included",
      oldPrice: "₹1200",
      newPrice: "₹850"
    },
    {
      name: "HBA1C Test",
      aka: "Diabetes 3-Month Average",
      reports: "6 hours",
      count: "1 test included",
      oldPrice: "₹600",
      newPrice: "₹450"
    }
  ];

  
  const [searchTerm, setSearchTerm] = useState("");

 
  const filteredTests = testList.filter((test) =>
    test.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>

        
        <div className="search-modal-header">
          <input
            type="text"
            placeholder="Search for tests or checkups"
            className="search-modal-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        
        <div className="results-scroll">
          {filteredTests.length === 0 ? (
            <p style={{ padding: "20px", textAlign: "center" }}>No tests found</p>
          ) : (
            filteredTests.map((test, index) => (
              <div key={index} className="result-card">

                <h4 className="test-title">{test.name}</h4>

                <div className="report-row">
                  <i className="bi bi-clock"></i>
                  <span>Reports Within <strong>{test.reports}</strong></span>
                </div>

                

                <p className="test-count">
                  <i className="bi bi-droplet"></i> {test.count}
                </p>

                <div className="card-bottom">
                  <button className="details-btn">View Details ›</button>

                  <div className="price-box">
                    <span className="old-price">{test.oldPrice}</span>
                    <span className="new-price">{test.newPrice}</span>
                  </div>

                  <button className="add-btn" onClick={() => { addToCart(test); onClose(); }}>+ Add</button>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default SearchModal;
