import React, { useRef, useState, useContext } from "react";
import "../styles/LabTests.css";
import Test1Image from "../assets/Test1.png";
import { FaFlask, FaClock, FaFileMedical } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";
import SearchModal from "./SearchModal";
import { CartContext } from "../context/CartContext";

function LabTests() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const { addToCart } = useContext(CartContext);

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
      <div className="tests-container container py-4">

 
    <div className="carousel-inner">

     
      <div className="carousel-item active position-relative text-center">
        <img
          src={Test1Image}
          className="img-fluid test-carousel-img rounded"
          alt="Test"
        />
      </div>

    </div>
  </div>



      <section className="search-section-test" data-aos="fade-up">
        <div className="glass-box-test">
          <div className="search-container-test">
            <div className="search-box-test ms-3">
              <div
                onClick={() => setIsSearchModalOpen(true)}
                style={{
                  cursor: "pointer",
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                }}
              >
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
              <button
                className="lab-btn "
                onClick={() => setIsSearchModalOpen(true)}
              >
                <Link className="nav-link">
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
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Complete Blood Count</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Complete Blood Count (CBC)",
                        title: "Complete Blood Count",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Glycosylated Haemoglobin</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Glycosylated Haemoglobin",
                        title: "Glycosylated Haemoglobin",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Fasting Blood Sugar (FBS)</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Fasting Blood Sugar (FBS)",
                        title: "Fasting Blood Sugar (FBS)",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Urin Test</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Urin Test",
                        title: "Urin Test",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="view-all-card d-flex justify-content-center align-items-center">
              <button
                className="btn btn-success rounded-pill px-4 py-3"
                onClick={() => setIsSearchModalOpen(true)}
              >
                View All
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

          <button className="view-btn">View All </button>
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
             <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">T3 & TSH Test</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "T3 & TSH Test",
                        title: "T3 & TSH Test",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Hydroxy Test</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Hydroxy Test",
                        title: "Hydroxy Test",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Cholesterol Test</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Cholesterol, LDL, HDL, TG",
                        title: "Cholesterol Test",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
             <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">CRP Test</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Complete Blood Count (CBC)",
                        title: "Complete Blood Count",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Na, K Test</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Na, K, Cl",
                        title: "Na, K, Cl",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="view-all-card d-flex justify-content-center align-items-center">
              <button
                className="btn btn-success rounded-pill px-4 py-3"
                onClick={() => setIsSearchModalOpen(true)}
              >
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
              
               <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Full Body Checkup (60 Tests)</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Full Body Checkup (60 Tests)",
                        title: "Full Body Checkup (60 Tests)",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Advanced Health Package</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Advanced Health Package",
                        title: "Advanced Health Package",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Diabetes Screening</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Diabetes Screening Package",
                        title: "Diabetes Screening",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded ">
                <h5 className="fw-bold text-white ms-2">Heart Health Test</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Heart Health",
                        title: "Heart Health",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="test-card shadow rounded-4 overflow-hidden">
              <div className="pill bg-success rounded mt">
                <h5 className="fw-bold text-white ms-2">Women Wellness Test</h5>
                 

                <p>
                  <span className="old-price text-white ms-2">₹600</span>
                  <span className="new-price text-white ms-2">₹450</span>
                  <span className="badge bg-success discount-badge text-white ms-2">
                    25% Off
                  </span>
                </p>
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
                  <button
                    className="btn btn-success rounded-pill px-4 w-100"
                    onClick={() =>
                      addToCart({
                        id: 1,
                        name: "Women Wellness Package",
                        title: "Women Wellness Package",
                        price: "₹350",
                        oldPrice: "₹410",
                        reports: "Reports within 6 hours",
                      })
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="view-all-card d-flex justify-content-center align-items-center">
              <button
                className="btn btn-success rounded-pill px-4 py-3"
                onClick={() => setIsSearchModalOpen(true)}
              >
                View All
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
