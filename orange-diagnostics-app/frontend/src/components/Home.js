import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/home.css";
import { FaFlask, FaClock, FaFileMedical } from "react-icons/fa";
import { Link } from "react-router-dom";

import SearchModal from "../components/SearchModal"; 

import poster1 from "../assets/heroAi1.png";
import poster2 from "../assets/heroAi2.png";
import poster3 from "../assets/heroAi3.png";

import img1 from "../assets/images/thumbsup.webp";
import img2 from "../assets/images/old-man-with-good-heart.webp";
import img3 from "../assets/images/throat-ichy.webp";
import img4 from "../assets/images/happy-couple.webp";

import heart from "../assets/vital/heart.png";
import kidney2 from "../assets/vital/kidney2.jpeg";
import blood from "../assets/vital/blood.jpeg";
import bone from "../assets/vital/bone.jpeg";
import liver from "../assets/vital/liver.jpeg";
import hormones from "../assets/vital/hormones.png";

function Home() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  const [activeSlide, setActiveSlide] = useState(0);
  const [currentGroup, setCurrentGroup] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const posters = [poster1, poster2, poster3];

  const heroData = [
    {
      title: "Full Body Checkup - Essential",
      price: "₹1599",
      oldPrice: "₹5243",
      discount: "70% Off",
      parameters: "91 parameters included",
      reports: "Reports within 6 hours",
      heading: "Get all your vitals tested",
      desc: "Find out your vitamin levels. Monitor your sugar and cholesterol.",
      img: img1,
    },
    {
      title: "Full Body Checkup - Comprehensive",
      price: "₹3699",
      oldPrice: "₹12563",
      discount: "70% Off",
      parameters: "105 parameters included",
      reports: "Reports within 14 hours",
      heading: "Monitor your heart health",
      desc: "Test silent issues with advanced cardiac tests and cut medical bills.",
      img: img2,
    },
    {
      title: "Thyroid Function Test (TFT)",
      price: "₹400",
      oldPrice: "₹589",
      discount: "32% Off",
      parameters: "3 tests included",
      reports: "Reports within 6 hours",
      heading: "Get your thyroid levels tested",
      desc: "Keep your thyroid and overall health in check with regular monitoring.",
      img: img3,
    },
    {
      title: "STD Test Checkup - Advanced",
      price: "₹3999",
      oldPrice: "₹9199",
      discount: "56% Off",
      parameters: "9 parameters included",
      reports: "Reports within 14 hours",
      heading: "Sexual Health monitoring",
      desc: "Regular testing is essential for sexually active folks. Test discreetly.",
      img: img4,
    },
  ];

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % posters.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [posters.length]);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroData.length);
    }, 5000);
    return () => clearInterval(heroTimer);
  }, [heroData.length]);

  const scrollLeft2 = () => {
    document.getElementById("testsSlider2").scrollLeft -= 350;
  };
  const scrollRight2 = () => {
    document.getElementById("testsSlider2").scrollLeft += 350;
  };

  return (
    <div className="home-page">
      <section className="poster-carousel rounded">
        <div
          id="posterCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="3000"
        >
          <div className="carousel-indicators">
            {posters.map((_, i) => (
              <button
                key={i}
                type="button"
                data-bs-target="#posterCarousel"
                data-bs-slide-to={i}
                className={i === 0 ? "active" : ""}
              ></button>
            ))}
          </div>

          <div className="carousel-inner">
            {posters.map((poster, i) => (
              <div
                key={i}
                className={`carousel-item ${i === 0 ? "active" : ""}`}
              >
                <img
                  src={poster}
                  className="d-block w-100 rounded"
                  alt={`poster-${i}`}
                  style={{ height: "380px", objectFit: "cover" }}
                />
              </div>
            ))}
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#posterCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon "></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#posterCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </section>

      <section className="search-section" data-aos="fade-up">
        <div className="glass-box">
          <div className="search-container">

            <div
              className="search-box ms-3"
              onClick={() => setIsSearchModalOpen(true)}
            >
              <i className="bi bi-search search-icon"></i>
              <input type="text" placeholder="Search for tests..." className="search-input" readOnly />
            </div>

            <button className="lab-btn" onClick={() => setIsSearchModalOpen(true)}>
              
                <i className="bi bi-flask me-2"></i> Tests
              
            </button>

          </div>
        </div>
      </section>

      <section className="check-signals d-flex align-items-center justify-content-center flex-wrap py-4">
        <div className="check-signal text-center mx-3 my-2">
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

          <button className="view-btn" onClick={() => setIsSearchModalOpen(true)}>View All Tests</button>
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

      <section className="hero-checkup-section bg-light" data-aos="fade-up">
        <div className="hero-container">
          <button
            className="hero-arrow left"
            onClick={() =>
              setHeroIndex((prev) =>
                prev === 0 ? heroData.length - 1 : prev - 1
              )
            }
          >
            <i className="bi bi-chevron-left"></i>
          </button>

          <div className="hero-slide">
            <div className="hero-card">
              <div className="hero-card-top">
                <span className="badge">Checkup</span>
                <div className="price">
                  <span className="old">{heroData[heroIndex].oldPrice}</span>
                  <span className="new">{heroData[heroIndex].price}</span>
                  <div className="discount">{heroData[heroIndex].discount}</div>
                </div>
              </div>

              <h5>{heroData[heroIndex].title}</h5>
              <p>
                <i className="bi bi-clipboard2-pulse me-2"></i>
                {heroData[heroIndex].parameters}
              </p>
              <p>
                <i className="bi bi-clock me-2"></i>
                {heroData[heroIndex].reports}
              </p>

              <div className="hero-buttons">
                <button className="btn-outline">View Details</button>
                <button className="btn-add">Add to Cart</button>
              </div>
            </div>

            <div className="hero-content">
              <h2>{heroData[heroIndex].heading}</h2>
              <p>{heroData[heroIndex].desc}</p>
              <div className="trust-info">
                <i className="bi bi-patch-check-fill me-2 text-warning"></i>
                Trusted by <strong>1M+ customers</strong>
              </div>
            </div>

            <div className="hero-image">
              <img src={heroData[heroIndex].img} alt="hero" />
            </div>
          </div>

          <button
            className="hero-arrow right"
            onClick={() => setHeroIndex((prev) => (prev + 1) % heroData.length)}
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>

        <div className="hero-dots">
          {heroData.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === heroIndex ? "active" : ""}`}
              onClick={() => setHeroIndex(i)}
            ></span>
          ))}
        </div>
      </section>

      <section className="vital-organs-section ">
        <div className="vo-container">
          <div className="vo-left">
            <h2 className="vo-title">
              For Vital Body <br /> Organs
            </h2>

            <p className="vo-desc">
              Explore our comprehensive range of diagnostic tests tailored for
              vital body organs. Our specialized diagnostic tests focus on
              evaluating the well-being of essential body organs, ensuring you
              receive the care you deserve.
            </p>
          </div>

          <div className="vo-right">
            <div className="vo-item">
              <img src={heart} />
            </div>

            <div className="vo-item">
              <img src={kidney2} />
            </div>

            <div className="vo-item">
              <img src={liver} />
            </div>

            <div className="vo-item">
              <img src={bone} />
            </div>

            <div className="vo-item">
              <div>
                <img src={blood} />
              </div>
            </div>

            <div className="vo-item">
              <img src={hormones} />
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>

          <div className="steps-wrapper">
            <div className="step-card">
              <div className="step-number">1</div>
              <h6>Book Your Test Online</h6>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h6>Sample Collected at Home</h6>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h6>Get Reports Digitally</h6>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials py-5 ">
        <div className="container">
          <h2 className="section-title mb-5 ">What Our Customers Say</h2>

          <div
            id="customerReviewCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="testimonial-card p-4 shadow-sm rounded w-75 mx-auto">
                  <p className="mb-3">
                    "Quick service and professional staff!"
                  </p>
                  <h6 className="text-success mb-0">— Ravi Kumar</h6>
                </div>
              </div>

              <div className="carousel-item">
                <div className="testimonial-card p-4 shadow-sm rounded w-75 mx-auto">
                  <p className="mb-3">
                    "Got my reports in 8 hours. Very convenient!"
                  </p>
                  <h6 className="text-success mb-0">— Anita Sharma</h6>
                </div>
              </div>

              <div className="carousel-item">
                <div className="testimonial-card p-4 shadow-sm rounded w-75 mx-auto">
                  <p className="mb-3">"Affordable and reliable experience."</p>
                  <h6 className="text-success mb-0">— Rahul Mehta</h6>
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#customerReviewCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon bg-light "></span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#customerReviewCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon bg-light"></span>
            </button>
          </div>
        </div>
      </section>

      {/* RENDER SEARCH MODAL */}
      {isSearchModalOpen && (
        <SearchModal onClose={() => setIsSearchModalOpen(false)} />
      )}
    </div>
  );
}

export default Home;
