import React, { useRef, useState } from "react";
import "../styles/LabTests.css";
import Test1Image from "../assets/Test1.webp";
import { FaFlask, FaClock, FaFileMedical } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";
import SearchModal from "./SearchModal";



function LabTests() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  const scrollLeft = () => {
    document.getElementById("testsSlider").scrollLeft -= 350;
  };
  const scrollRight = () => {
    document.getElementById("testsSlider").scrollLeft += 350;
  };

  const scrollLeft2 = () => {
    document.getElementById("testsSlider2").scrollLeft -= 350;
  };
  const scrollRight2 = () => {
    document.getElementById("testsSlider2").scrollLeft += 350;
  };

  const scrollLeft3 = () => {
    document.getElementById("testsSlider3").scrollLeft -= 350;
  };
  const scrollRight3 = () => {
    document.getElementById("testsSlider3").scrollLeft += 350;
  };

  return (
    <div className="labtests-page">
      <div className="tests-container">
        <div
          id="carouselExampleAutoplaying"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active position-relative">
              <img src={Test1Image} className="d-block w-75" alt="" />

              <div className="carousel-overlay ">
                <h2>Blood Test at Home </h2>
                <p>
                  With Orange Health Labs, book a blood or urine lab test at
                  home & get the fastest sample collection from a certified lab
                  near you. Enjoy high-quality diagnostics from the comfort of
                  your home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="search-section-test" data-aos="fade-up">
        <div className="glass-box-test">
          <div className="search-container-test">
            <div className="search-box-test ms-3">
              <div onClick={() => setIsSearchModalOpen(true)} style={{ cursor: "pointer", width: "100%", display: "flex", alignItems: "center" }}>
                <i className="bi bi-search search-icon"></i>
                <input
                  type="text"
                  placeholder="Search for tests or checkups..."
                  className="search-input"
                  onClick={() => setIsSearchModalOpen(true)}
                  readOnly
                />
              </div>
            </div>
            <span className="search-buttons ">
              <button className="lab-btn " onClick={() => setIsSearchModalOpen(true)}>
                <Link  className="nav-link">
                  <i className="bi bi-flask me-2"></i> Tests
                </Link>
              </button>
            </span>
          </div>
        </div>
      </section>

      {isSearchModalOpen && (
        <SearchModal onClose={() => setIsSearchModalOpen(false)} />
      )}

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
          <h2 className="mb-4 fw-bold">Popular Tests</h2>

          <button className="scroll-btn left" onClick={() => scrollLeft()}>
            ❮
          </button>
          <button className="scroll-btn right" onClick={() => scrollRight()}>
            ❯
          </button>

          <div className="tests-slider" id="testsSlider">
            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="test-card-header d-flex justify-content-between align-items-center p-3">
                <h5>Complete Blood </h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>
                <div className="text-end">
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
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹618
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹490</h5>
                  <span className="discount-badge">21% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Glycosylated Haemoglobin </h5>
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
                <h5>Fasting Blood </h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>
                <div className="text-end">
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
                <h5>Fasting Blood </h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>
                <div className="text-end">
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

      <section className="checkups-section">
        <div className="checkups-left">
          <h2 className="title">
            Most Booked
            <br />
            Checkups
          </h2>
          <p className="subtitle">
            India’s fastest AI powered & temperature-controlled supply chain to
            collect and test your blood in freshest state.
          </p>

          <button className="view-btn">View All Checkups</button>
        </div>

        <div className="checkups-right">
          <div className="check-card orange-card card-large">
            <h3>
              Full Body
              <br />
              Checkup
            </h3>
            <button className="arrow-btn">›</button>
          </div>

          <div className="check-card green-card card-small">
            <h3>
              Sexual
              <br />
              Health
            </h3>
            <button className="arrow-btn">›</button>
          </div>

          <div className="check-card green-card card-small">
            <h3>
              Women’s
              <br />
              Health
            </h3>
            <button className="arrow-btn">›</button>
          </div>

          <div className="check-card orange-card card-medium">
            <h3>
              Allergy
              <br />
              Checkup
            </h3>
            <button className="arrow-btn">›</button>
          </div>
        </div>
      </section>

      <section className="popular-tests-section py-5 bg-light h-100">
        <div className="container-tests-section">
          <h2 className="mb-4 fw-bold">Recommended Tests</h2>

          <button className="scroll-btn left" onClick={scrollLeft2}>
            ❮
          </button>
          <button className="scroll-btn right" onClick={scrollRight2}>
            ❯
          </button>

          <div className="tests-slider" id="testsSlider2">
            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="test-card-header d-flex justify-content-between align-items-center p-3">
                <h5>Thyroid Profile</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹720
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹599</h5>
                  <span className="discount-badge">17% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">T3, T4 & TSH</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-file-earmark-medical me-2 text-success"></i>
                  <span>
                    Reports within <strong>12 hours</strong>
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
                <h5>Vitamin D </h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹1400
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹999</h5>
                  <span className="discount-badge">29% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Vitamin D - 25 Hydroxy</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-sun me-2 text-success"></i>
                  <span>
                    Reports within <strong>24 hours</strong>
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
                <h5>Lipid Profile</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹900
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹720</h5>
                  <span className="discount-badge">20% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Cholesterol, LDL, HDL, TG</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-activity me-2 text-success"></i>
                  <span>
                    Reports within <strong>8 hours</strong>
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
                <h5>C-Reactive Protein</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹600
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹450</h5>
                  <span className="discount-badge">25% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">CRP (Inflammation marker)</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-shield-check me-2 text-success"></i>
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
                <h5>Electrolytes Panel</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Test
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹520
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹399</h5>
                  <span className="discount-badge">23% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Na, K, Cl</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-droplet me-2 text-success"></i>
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
                View All
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="popular-tests-section py-5 bg-light h-100 mt-5">
        <div className="container-tests-section">
          <h2 className="mb-4 fw-bold">Health Packages</h2>

          <button className="scroll-btn left" onClick={scrollLeft3}>
            ❮
          </button>
          <button className="scroll-btn right" onClick={scrollRight3}>
            ❯
          </button>

          <div className="tests-slider" id="testsSlider3">
            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="test-card-header d-flex justify-content-between align-items-center p-3">
                <h5>Full Body</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Package
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹2599
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹1499</h5>
                  <span className="discount-badge">42% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Full Body Checkup (60 Tests)</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-box-seam me-2 text-success"></i>
                  <span>
                    Reports within <strong>24-48 hours</strong>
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
                <h5>Advanced</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Package
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹4999
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹2999</h5>
                  <span className="discount-badge">40% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Advanced Health Package</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-gem me-2 text-success"></i>
                  <span>
                    Reports within <strong>48 hours</strong>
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
                <h5>Diabetes</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Package
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹1299
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹799</h5>
                  <span className="discount-badge">38% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Diabetes Screening Package</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-graph-up me-2 text-success"></i>
                  <span>
                    Reports within <strong>6-12 hours</strong>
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
                <h5>Heart Health</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Package
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹2199
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹1399</h5>
                  <span className="discount-badge">36% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Heart Health Package</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-heart me-2 text-success"></i>
                  <span>
                    Reports within <strong>12-24 hours</strong>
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
                <h5>Women wel</h5>
                <span className="badge bg-light text-dark px-3 py-1 rounded-pill">
                  Package
                </span>
                <div className="text-end">
                  <small className="text-decoration-line-through text-light">
                    ₹1799
                  </small>
                  <h5 className="text-white fw-bold mb-0">₹1199</h5>
                  <span className="discount-badge">33% Off</span>
                </div>
              </div>

              <div className="p-3">
                <h5 className="fw-bold mb-2">Women Wellness Package</h5>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-person-heart me-2 text-success"></i>
                  <span>
                    Reports within <strong>24 hours</strong>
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
                View All Packages
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="tests-seo-content">
        <h3>Why Book Lab Tests Online?</h3>

        <p>
          Booking blood tests online makes healthcare faster, simpler, and more
          convenient. With doorstep sample collection, you can avoid travelling
          to diagnostic centres or waiting in long queues. Our certified labs
          ensure accurate results, fast reporting, and complete safety
          throughout the process.
        </p>

        <p>
          Whether you need routine blood tests, specialized hormone tests,
          advanced profiles, or preventive health checkups — everything is
          available in one place with clear pricing and expert support. Get fast
          digital reports and monitor your health with ease.
        </p>
      </section>

      {isSearchModalOpen && (
        <SearchModal onClose={() => setIsSearchModalOpen(false)} />
      )}
    </div>
  );
}

export default LabTests;
