import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Checkup.css";
import Test1Image from "../assets/Test1.webp";
import {
  FaFlask,
  FaClock,
  FaFileMedical,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import {
  FaStethoscope,
  FaUserFriends,
  FaFemale,
  FaHeartbeat,
  FaSmoking,
  FaRibbon,
} from "react-icons/fa";

export default function Checkup() {
  const scrollLeft = () => {
    document.getElementById("testsSlider").scrollLeft -= 350;
  };

  const scrollRight = () => {
    document.getElementById("testsSlider").scrollLeft += 350;
  };

  

  return (
    <div className="Checkup-page">
      <div className="Checkup-container">
        <div
          id="carouselExampleAutoplaying"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner-checkup">
            <div className="carousel-item active position-relative">
              <img src={Test1Image} className="d-block w-75" alt="" />

              <div className="carousel-overlay-checkup ">
                <h2>Full Body Checkups </h2>
                <p>
                  In today’s fast-paced world, it’s essential to prioritize your
                  health and not let it take a back seat. Experience hassle-free
                  testing by booking our comprehensive full body checkup
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="checkup-section-test" data-aos="fade-up">
        <div className="glass-box-test">
          <div className="search-container-test">
            <div className="search-box-test ms-3">
              <i className="bi bi-search search-icon"></i>
              <input
                type="text"
                placeholder="Search for tests or checkups..."
                className="search-input"
              />
            </div>
            <span className="search-buttons ">
              <button className="lab-btn ">
                <i className="bi bi-flask me-2"></i> Tests
              </button>
              <button className="checkup-btn">
                <i className="bi bi-heart-pulse me-2"></i> Checkups
              </button>
            </span>
          </div>
        </div>
      </section>

      <section className="trust-signals d-flex align-items-center justify-content-center flex-wrap py-4">
        <div className="trust-signal text-center mx-3 my-2">
          <span className="trust-icon bg-light-orange">
            <FaFlask />
          </span>
          <p className="trust-text">Certified</p>
          <h6 className="trust-subtext">Labs</h6>
        </div>

        <div className="trust-signal text-center mx-3 my-2">
          <span className="trust-icon bg-light-green">
            <FaClock />
          </span>
          <p className="trust-text">60 mins collection</p>
          <h6 className="trust-subtext">6 AM – 10 PM</h6>
        </div>

        <div className="trust-signal text-center mx-3 my-2">
          <span className="trust-icon bg-light-blue">
            <FaFileMedical />
          </span>
          <p className="trust-text">Reports in</p>
          <h6 className="trust-subtext">6 hours</h6>
        </div>
      </section>

      <section className="popular-tests-section py-5 bg-light h-100">
        <div className="container-tests-section">
          <h2 className="mb-4 fw-bold">Popular Checkups</h2>

          <button className="scroll-btn left" onClick={() => scrollLeft()}>
            ❮
          </button>
          <button className="scroll-btn right" onClick={() => scrollRight()}>
            ❯
          </button>

          <div className="tests-slider" id="testsSlider">
            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="test-card-header d-flex justify-content-between align-items-center p-3">
                <h5>Complete Blood</h5>

                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>

                <div className="price-box">
                  <small className="text-decoration-line-through text-light">
                    ₹410
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹350</h5>
                  <span className="discount-badge">15% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Complete Blood Count (CBC)</h5>

                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-heart-pulse me-2 text-success"></i>
                  <span>
                    Reports within <strong>6 hours</strong>
                  </span>
                </div>

                <div className="d-flex justify-content-between">
                  <button className="btn btn-outline-success rounded-pill px-4">
                    View Details
                  </button>
                  <button className="btn btn-success rounded-pill px-4">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="test-card-header d-flex justify-content-between align-items-center p-3">
                <h5>Glycosylated</h5>

                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>

                <div className="price-box">
                  <small className="text-decoration-line-through text-light">
                    ₹618
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹490</h5>
                  <span className="discount-badge">21% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Glycosylated Haemoglobin</h5>

                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-heart-pulse me-2 text-success"></i>
                  <span>
                    Reports within <strong>6 hours</strong>
                  </span>
                </div>

                <div className="d-flex justify-content-between">
                  <button className="btn btn-outline-success rounded-pill px-4">
                    View Details
                  </button>
                  <button className="btn btn-success rounded-pill px-4">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="test-card-header d-flex justify-content-between align-items-center p-3">
                <h5>Fasting Blood</h5>

                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>

                <div className="price-box">
                  <small className="text-decoration-line-through text-light">
                    ₹310
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹250</h5>
                  <span className="discount-badge">20% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Fasting Blood Sugar (FBS)</h5>

                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-heart-pulse me-2 text-success"></i>
                  <span>
                    Reports within <strong>6 hours</strong>
                  </span>
                </div>

                <div className="d-flex justify-content-between">
                  <button className="btn btn-outline-success rounded-pill px-4">
                    View Details
                  </button>
                  <button className="btn btn-success rounded-pill px-4">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="test-card-header d-flex justify-content-between align-items-center p-3">
                <h5>Fasting Blood</h5>

                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>

                <div className="price-box">
                  <small className="text-decoration-line-through text-light">
                    ₹310
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹250</h5>
                  <span className="discount-badge">20% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Fasting Blood Sugar (FBS)</h5>

                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-heart-pulse me-2 text-success"></i>
                  <span>
                    Reports within <strong>6 hours</strong>
                  </span>
                </div>

                <div className="d-flex justify-content-between">
                  <button className="btn btn-outline-success rounded-pill px-4">
                    View Details
                  </button>
                  <button className="btn btn-success rounded-pill px-4">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="view-all-card d-flex justify-content-center align-items-center">
              <button className="btn btn-success rounded-pill px-4 py-3">
                View All Tests
              </button>
            </div>
          </div>
        </div>
      </section>

      

      <section className="mhc-section">
        <div className="mhc-left">
          <h2 className="mhc-title">
            Popular Health Checkups Booked in Bangalore
          </h2>

          <p className="mhc-subtitle">
            India’s fastest AI powered & temperature - controlled supply chain
            to collect and test your blood in freshest state.
          </p>
        </div>

        <div className="mhc-right">
          <div className="mhc-card mhc-orange mhc-large">
            <h3>
              Full Body
              <br />
              Checkup
            </h3>
            <button className="mhc-arrow">›</button>
          </div>

          <div className="mhc-card mhc-green mhc-small">
            <h3>
              Sexual
              <br />
              Health
            </h3>
            <button className="mhc-arrow">›</button>
          </div>

          <div className="mhc-card mhc-green mhc-small">
            <h3>
              Women’s
              <br />
              Health
            </h3>
            <button className="mhc-arrow">›</button>
          </div>

          <div className="mhc-card mhc-orange mhc-medium">
            <h3>
              Allergy
              <br />
              Checkup
            </h3>
            <button className="mhc-arrow">›</button>
          </div>
        </div>
      </section>

      <section className="curated-checkups-wrapper">
        <div className="curated-left">
          <h2 className="curated-title">
            Curated
            <br />
            Medical
            <br />
            Checkups For
            <br />
            You
          </h2>
        </div>

        <div className="curated-grid">
          <div className="curated-card">
            <FaStethoscope className="curated-icon" />
            <p>Diabetes Checkup</p>
          </div>

          <div className="curated-card">
            <FaUserFriends className="curated-icon" />
            <p>Senior Citizen</p>
          </div>

          <div className="curated-card">
            <FaFemale className="curated-icon" />
            <p>Women's Health</p>
          </div>

          <div className="curated-card">
            <FaHeartbeat className="curated-icon" />
            <p>Full Body Checkups</p>
          </div>

          <div className="curated-card">
            <FaSmoking className="curated-icon" />
            <p>Lifestyle Checkup</p>
          </div>

          <div className="curated-card">
            <FaRibbon className="curated-icon" />
            <p>Cancer Checkup</p>
          </div>
        </div>
      </section>

      <section class="final-cta bg-light">
        <div class="final-cta__container">
          <div class="final-cta__text">
            <h3>Your Health, Our Priority</h3>
            <p>
              We combine modern diagnostic technology with safe, fast home
              sample collection and certified labs — so you get accurate
              results, fast. Book a checkup now and receive secure digital
              reports within hours.
            </p>
            <div class="final-cta__badges">
              <span class="badge">NABL & ISO certified labs</span>
              <span class="badge">Trained phlebotomists</span>
              <span class="badge">Temperature-controlled transport</span>
            </div>
          </div>

          <div class="final-cta__actions">
            <Link href="/book" class="btn btn-1">
              Book Your Checkup
            </Link>
            
            <p class="micro">
              Reports in 6–12 hours* • Secure digital delivery
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
