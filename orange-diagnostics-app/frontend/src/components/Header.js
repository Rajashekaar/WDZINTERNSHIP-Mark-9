import React, { useState, useContext } from "react";
import "../styles/header.css";
import { Link, NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { FaSignInAlt, FaHome, FaFlask } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import SearchModal from "./SearchModal";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Select City");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const { user, logout } = useContext(AuthContext);
  const { cart, removeFromCart } = useContext(CartContext);

  const closeMenu = () => setIsMenuOpen(false);
  const navigate = useNavigate();

  const handleCityClick = (city) => {
    setSelectedCity(city);
    setIsLocationModalOpen(false);
  };

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  const closeNavbarCollapse = () => {
    const navbarCollapse = document.getElementById("mainNavbar");
    if (navbarCollapse.classList.contains("show")) {
      new window.bootstrap.Collapse(navbarCollapse).toggle();
    }
  };

  const handleCheckout = () => {
    if (!user) {
      navigate("/login");
    } else {
      navigate("/Checkout");
    }
  };

  return (
    <>
      <header className="main-header">
        <nav className="navbar navbar-expand-lg bg-white shadow-sm">
          <div className="container-fluid px-4">
            <Link to="/" className="navbar-brand logo fs-3">
              <span className="orange">Diagno</span>
              <span className="green">Care</span>
            </Link>

            <div
              className="location-section d-none d-lg-flex"
              onClick={() => setIsLocationModalOpen(true)}
            >
              <i className="bi bi-geo-alt-fill location-icon"></i>
              <div className="location-text-box">
                <span className="location-label">My Location</span>
                <span className="selected-city">{selectedCity}</span>
              </div>
              <i className="bi bi-chevron-down dropdown-icon"></i>
            </div>

            <button
              className="navbar-toggler border-0"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNavbar"
            >
              <i className="bi bi-list fs-1 text-success"></i>
            </button>

            <div
              className="collapse navbar-collapse justify-content-end"
              id="mainNavbar"
            >
              {/* ✅ Added Close Button For Mobile */}
              <button
                className="btn-close d-lg-none ms-auto me-3 mt-3"
                onClick={closeNavbarCollapse}
              ></button>

              <ul className="navbar-nav align-items-lg-center gap-lg-3 mt-3 mt-lg-0">
                <li className="nav-item">
                  <NavLink
                    to="/"
                    className="nav-link nav-item-custom"
                    onClick={closeNavbarCollapse}
                  >
                    <FaHome className="mb-1 me-1" /> Home
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    to="/labtests"
                    className="nav-link nav-item-custom"
                    onClick={closeNavbarCollapse}
                  >
                    <FaFlask className="mb-1 me-1" /> Tests
                  </NavLink>
                </li>

                {user && (
                  <li
                    className="nav-item"
                    onClick={() => setIsMenuOpen(true)}
                    style={{ cursor: "pointer" }}
                  >
                    <span className="nav-link nav-item-custom">
                      <i className="bi bi-list"></i> Menu
                    </span>
                  </li>
                )}

                <button className="support-btn">
                  <i className="bi bi-whatsapp"></i> Support
                </button>

                <button
                  className="cart-btn ms-0"
                  onClick={() => setIsCartOpen(true)}
                >
                  <i className="bi bi-cart3"></i> Cart ({cart.length})
                </button>

                {!user && (
                  <Link to="/login" className="nav-link">
                    <button className="Signin">
                      <FaSignInAlt />
                    </button>
                  </Link>
                )}
              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* LOCATION MODAL */}
      {isLocationModalOpen && (
        <div
          className="location-modal-overlay"
          onClick={() => setIsLocationModalOpen(false)}
        >
          <div
            className="location-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="location-modal-header">
              <h4>Select your city</h4>

              <button
                className="close-btn"
                onClick={() => setIsLocationModalOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="city-grid">
              {[
                "Bangalore",
                "Hyderabad",
                "Delhi",
                "Mumbai",
                "Noida",
                "Gurugram",
              ].map((city) => (
                <button
                  key={city}
                  className={`city-btn ${
                    selectedCity === city ? "active" : ""
                  }`}
                  onClick={() => handleCityClick(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CART SIDEBAR */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <i
                className="bi bi-chevron-left back-icon"
                onClick={() => setIsCartOpen(false)}
              ></i>
              <span>Back to home</span>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart-box">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
                  alt="empty"
                  className="empty-img"
                />
                <h4>Your cart is empty.</h4>
                <p>Looks like you haven't added any test / checkup</p>

                <button className="add-test-btn">Add test/checkup</button>
              </div>
            ) : (
              <div className="cart-items">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="cart-item"
                    style={{
                      borderBottom: "1px solid #ddd",
                      padding: "15px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <h6 style={{ marginBottom: "5px" }}>
                        {item.title || item.name}
                      </h6>
                      <p
                        style={{
                          fontSize: "14px",
                          color: "#666",
                          marginBottom: "5px",
                        }}
                      >
                        {item.newPrice || item.price}
                      </p>
                      {item.reports && (
                        <small style={{ color: "#999" }}>
                          📋 {item.reports}
                        </small>
                      )}
                    </div>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div style={{ padding: "15px", textAlign: "center" }}>
                  <button
                    className="btn btn-success btn-sm"
                    style={{ width: "100%" }}
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MENU SIDEBAR */}
      {isMenuOpen && (
        <div className="cart-overlay" onClick={() => setIsMenuOpen(false)}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <i
                className="bi bi-chevron-left back-icon"
                onClick={() => setIsMenuOpen(false)}
              ></i>
              <span>Back to home</span>
            </div>

            <div className="menu-content">
              {user && (
                <div className="menu-profile">
                  <p className="menu-username">{user.name}</p>
                  <p className="menu-phone">{user.phone}</p>

                  <button
                    className="menu-profile-btn"
                    onClick={() => setIsProfileModalOpen(true)}
                  >
                    <i className="bi bi-person-circle"></i> My Profile
                  </button>
                </div>
              )}

              {isProfileModalOpen && (
                <div
                  className="profile-modal-overlay"
                  onClick={() => setIsProfileModalOpen(false)}
                >
                  <div
                    className="profile-modal-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="profile-modal-header">
                      <h4>{user.name}</h4>
                      <button
                        className="close-btn"
                        onClick={() => setIsProfileModalOpen(false)}
                      >
                        ×
                      </button>
                    </div>

                    <p className="profile-info">{user.phone}</p>
                    <p className="profile-info">{user.email}</p>

                    <div className="profile-tabs">
                      <button className="tab" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right"></i> Log Out
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <ul className="menu-list">
                <li>
                  <Link
                    to="/Bookings"
                    className="nav-link nav-item-custom"
                    onClick={closeMenu}
                  >
                    <i className="bi bi-calendar-event"></i> Bookings
                  </Link>
                </li>
                <li>
                  <Link
                    className="nav-link nav-item-custom"
                    onClick={() => {
                      closeMenu();
                      setIsSearchModalOpen(true);
                    }}
                  >
                    <i className="bi bi-search"></i> Search Any Tests
                  </Link>
                </li>

                <li>
                  <Link
                    to="/Reports"
                    className="nav-link nav-item-custom"
                    onClick={closeMenu}
                  >
                    <i className="bi bi-file-earmark-arrow-down"></i> Download Reports
                  </Link>
                </li>
                <li>
                  <Link
                    to="/About"
                    className="nav-link nav-item-custom"
                    onClick={closeMenu}
                  >
                    <i className="bi bi-info-circle"></i> About DiagnoCare
                  </Link>
                </li>
              </ul>

              <div className="menu-social">
                <i className="bi bi-facebook"></i>
                <i className="bi bi-twitter"></i>
                <i className="bi bi-youtube"></i>
                <i className="bi bi-linkedin"></i>
                <i className="bi bi-whatsapp"></i>
              </div>

              <p className="menu-footer">© 2025 DiagnoCare. All rights reserved.</p>
            </div>
          </div>

          {isSearchModalOpen && (
            <SearchModal onClose={() => setIsSearchModalOpen(false)} />
          )}
        </div>
      )}
    </>
  );
};

export default Header;
