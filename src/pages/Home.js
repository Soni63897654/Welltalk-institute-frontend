import React, { useState, useEffect, memo } from "react";
import { Link } from "react-router-dom";
import { getCoursesAPI, getSpecializationsAPI } from "../services/api";
import "../styles/Home.css";

// Asset Imports
import slider1 from "../assets/slider1.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";

function Home() {
  const [courses, setCourses] = useState([]);
  const [specializations, setSpecializations] = useState([]); // Fixed: Defined missing state
  const [activeTab, setActiveTab] = useState("all"); 
  const [loading, setLoading] = useState(true);
  
  // Fee Estimator Widget State
  const [program, setProgram] = useState("spoken");
  const [timing, setTiming] = useState("weekend");

  useEffect(() => {
    // Fetch both endpoints simultaneously
    Promise.all([
      getCoursesAPI(),
      getSpecializationsAPI()
    ])
      .then(([coursesResponse, specsResponse]) => {
        // Handle Courses Data
        if (coursesResponse && coursesResponse.status) {
          setCourses(coursesResponse.data);
        } else if (Array.isArray(coursesResponse)) {
          setCourses(coursesResponse);
        }

        // Handle Specializations Data structure matching your backend payload
        if (specsResponse && specsResponse.status && specsResponse.data) {
          setSpecializations(specsResponse.data.data || []);
        }
        
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching data via central APIs:", error);
        setLoading(false);
      });
  }, []);

  const categories = ["all", ...new Set(courses.map(c => c.category?.name).filter(Boolean))];
  const filteredCourses = courses.filter(course => 
    activeTab === "all" || course.category?.name === activeTab
  ).slice(0, 3);

  const heroImages = [ { image: slider1 }, { image: slider2 }, { image: slider3 } ];

  return (
    <div className="home-wrapper">
      
      {/* SECTION 1: FULL-WIDTH PREMIUM HERO SLIDER */}
      <section className="hero-slider-section">
        <div className="position-relative w-100 overflow-hidden shadow-sm image-slider-container">
          <div id="premiumHeroSlider" className="carousel slide carousel-fade h-100 w-100" data-bs-ride="carousel">
            <div className="carousel-inner h-100 w-100">
              {heroImages.map((slide, index) => (
                <div
                  key={index}
                  className={`carousel-item h-100 w-100 position-relative ${index === 0 ? "active" : ""}`}
                  data-bs-interval="4500"
                >
                  <img
                    src={slide.image}
                    alt="WellTalk Institute Banner"
                    className="d-block w-100 h-100 slider-image-render"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* minimal dot indicator */}
          <div className="carousel-indicators clean-indicators">
            <button type="button" data-bs-target="#premiumHeroSlider" data-bs-slide-to="0" className="active" aria-current="true"></button>
            <button type="button" data-bs-target="#premiumHeroSlider" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#premiumHeroSlider" data-bs-slide-to="2"></button>
          </div>

          {/* Arrow */}
          <button className="carousel-control-prev clean-arrow-btn" type="button" data-bs-target="#premiumHeroSlider" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next " type="button" data-bs-target="#premiumHeroSlider" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* 3. CORE TRAINING PILLARS - Dynamic Block */}
      <section className="py-5 container">
        {/* SECTION TITLE HEADER */}
        <div className="text-center mb-5">
          <span className="text-danger fw-bold text-uppercase small text-tracking">
            What We Specialize In
          </span>
          <h2 className="fw-bold fs-1 mt-1 text-dark" style={{ letterSpacing: "-0.5px" }}>
            Our Core Transformation Modules
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "550px" }}>
            Scientifically designed practical modules to shift your confidence dynamics.
          </p>
        </div>

        {/* CORE TRANSFORMATION CARDS GRID */}
        <div className="row g-4">
          {specializations.length === 0 ? (
            <p className="text-center text-muted">No specializations available right now.</p>
          ) : (
            specializations.map((spec) => (
              <div className="col-lg-4 col-md-6" key={spec.id}>
                <Link to={`/programs/${spec.slug}`} className="text-decoration-none d-block h-100">
                  <div className="card h-100 border-0 text-center transition-hover module-pillar-card shadow-sm">
                    {/* Top Image Block */}
                    <div className="position-relative overflow-hidden card-image-wrap">
                      <img 
                        src={spec.image_url} 
                        alt={spec.title} 
                        className="w-100 pillar-card-img"
                      />
                      {/* Floating Badge Icon */}
                      <div className="position-absolute pillar-icon-badge">
                        <i className={spec.icon_class || "fa-solid fa-microphone-lines"}></i>
                      </div>
                    </div>
                    {/* Card Content Data */}
                    <div className="p-4 pt-3 text-start">
                      <h4 className="mb-2 text-dark fw-bold" style={{ fontSize: "1.25rem" }}>{spec.title}</h4>
                      <p className="text-muted small mb-0 lh-base">{spec.description}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 5. ACTIVE LIVE LEARNING BATCHES PROGRAM GRID */}
      <section className="py-5 my-3">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold fs-1">Find the perfect plan for you</h2>
            <p className="text-muted">Choose your goals and start practicing instantly</p>
            
            <div className="d-inline-flex bg-light p-2 mt-3 filter-pill-container">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  className="btn px-4 py-2 text-capitalize border-0 filter-category-btn"
                  style={{
                    backgroundColor: activeTab === cat ? "#c92127" : "transparent",
                    color: activeTab === cat ? "#ffffff" : "var(--text-secondary)"
                  }}
                  onClick={() => setActiveTab(cat)}
                >
                  {cat === "all" ? "All Programs" : cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border brand-spinner" role="status"></div>
            </div>
          ) : (
            <div className="row g-4 justify-content-center">
              {filteredCourses.length === 0 ? (
                <p className="text-center text-muted">No batches active in this category right now.</p>
              ) : (
                filteredCourses.map((course) => (
                  <div className="col-lg-4 col-md-6" key={course.id}>
                    <div className="card h-100 border border-light p-3 shadow-sm transition-hover course-profile-card">
                      <img 
                        src={course.image_url} 
                        className="w-100 course-image" 
                        alt={course.title} 
                      />
                      <div className="card-body pt-3 px-1 d-flex flex-column">
                        <span className="small fw-semibold mb-1 text-uppercase text-tracking course-category-tag">
                          {course.category?.name || "English"}
                        </span>
                        <h5 className="fw-bold mb-2 text-dark text-primary-color">{course.title}</h5>
                        <div className="d-flex align-items-center gap-3 text-muted small mb-3">
                          <span><i className="fa-regular fa-clock me-1"></i> {course.duration}</span>
                          <span>•</span>
                          <span><i className="fa-regular fa-user me-1"></i> {course.instructor_name}</span>
                        </div>
                        <p className="text-muted small flex-grow-1 mb-3 text-truncate-2">{course.description}</p>
                        
                        <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top border-light">
                          <div>
                            <span className="text-muted small d-block" style={{ fontSize: "0.75rem" }}>Total Price</span>
                            <strong className="fs-4 fw-bold course-price-color">₹{parseFloat(course.price).toFixed(0)}</strong>
                          </div>
                          <Link to={`/courses/${course.id}`} className="btn btn-brand-cta-sm btn-sm px-4 py-2">
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          <div className="text-center mt-5">
            <Link to="/courses" className="text-decoration-none fw-bold brand-link-color">
              See all learning programs <i className="fa-solid fa-arrow-right ms-1"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. VIDEO PREVIEW SECTION */}
      <section className="py-5" style={{ backgroundColor: "#ffffff" }}>
        <div className="container py-3">
          <div className="text-center mb-5">
            <h2 className="fw-bold fs-1">Inside WellTalk Transformation Stages</h2>
            <p className="text-muted">Take a look at our live interactive podium sessions and public speaking assignments</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm overflow-hidden transition-hover video-preview-card">
                <div className="position-relative">
                  <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400" className="w-100 video-thumb-img" alt="Video Thumbnail" />
                  <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="position-absolute top-50 start-50 translate-middle btn btn-light rounded-circle d-flex align-items-center justify-content-center shadow-lg video-play-button">
                    <i className="fa-solid fa-play fs-4 ms-1"></i>
                  </a>
                </div>
                <div className="card-body p-3 bg-white border border-top-0 border-light video-card-footer">
                  <h6 className="fw-bold mb-1 text-dark">How to Eradicate Stage Fear</h6>
                  <span className="text-muted small">⏱️ 15th Championship Clip</span>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm overflow-hidden transition-hover video-preview-card">
                <div className="position-relative">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=400" className="w-100 video-thumb-img" alt="Video Thumbnail" />
                  <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="position-absolute top-50 start-50 translate-middle btn btn-light rounded-circle d-flex align-items-center justify-content-center shadow-lg video-play-button">
                    <i className="fa-solid fa-play fs-4 ms-1"></i>
                  </a>
                </div>
                <div className="card-body p-3 bg-white border border-top-0 border-light video-card-footer">
                  <h6 className="fw-bold mb-1 text-dark">Public Speaking Mastery Rules</h6>
                  <span className="text-muted small">⏱️ Classroom Training Session</span>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm overflow-hidden transition-hover video-preview-card">
                <div className="position-relative">
                  <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=400" className="w-100 video-thumb-img" alt="Video Thumbnail" />
                  <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="position-absolute top-50 start-50 translate-middle btn btn-light rounded-circle d-flex align-items-center justify-content-center shadow-lg video-play-button">
                    <i className="fa-solid fa-play fs-4 ms-1"></i>
                  </a>
                </div>
                <div className="card-body p-3 bg-white border border-top-0 border-light video-card-footer">
                  <h6 className="fw-bold mb-1 text-dark">Student Performance & Feedback</h6>
                  <span className="text-muted small">⏱️ Actual Stage Deliverable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. UPCOMING EVENTS */}
      <section className="py-5 upcoming-events-section">
        <div className="container py-3">
          <div className="text-center mb-5">
            <h2 className="fw-bold fs-1">Upcoming Events & Bootcamps</h2>
            <p className="text-muted">Don't just learn inside classrooms. Join our offline meets & public presentation tours!</p>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm bg-white overflow-hidden h-100 transition-hover event-horizontal-card">
                <div className="row g-0 h-100">
                  <div className="col-md-5">
                    <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=400" className="h-100 w-100 event-side-img" alt="Trip" />
                  </div>
                  <div className="col-md-7 p-4 d-flex flex-column justify-content-between">
                    <div>
                      <span className="badge event-type-badge mb-2 px-2 py-1"> Campfire Night</span>
                      <h5 className="fw-bold text-dark">Weekend English BootCamp Trip</h5>
                      <p className="text-muted small">A 2-day nature trip where speaking native language is restricted! Practice communication naturally with fun outdoor games.</p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-light">
                      <span className="text-muted small"><i className="fa-regular fa-calendar-days me-1"></i> July 15, 2026</span>
                      <Link to="/events" className="btn btn-brand-cta-sm btn-sm px-3 fw-semibold">Join Trip</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card border-0 shadow-sm bg-white overflow-hidden h-100 transition-hover event-horizontal-card">
                <div className="row g-0 h-100">
                  <div className="col-md-5">
                    <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=400" className="h-100 w-100 event-side-img" alt="Seminar" />
                  </div>
                  <div className="col-md-7 p-4 d-flex flex-column justify-content-between">
                    <div>
                      <span className="badge event-type-badge mb-2 px-2 py-1"> Public Speaking</span>
                      <h5 className="fw-bold text-dark">Stage Fear & Confidence Meet</h5>
                      <p className="text-muted small">Meet your instructors and fellow learners offline in Delhi. Get an exclusive chance to speak on a real stage setup.</p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-light">
                      <span className="text-muted small"><i className="fa-regular fa-calendar-days me-1"></i> August 02, 2026</span>
                      <Link to="/events" className="btn btn-brand-cta-sm btn-sm px-3 fw-semibold">Book Ticket</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. EXPERT MENTORS SYSTEM */}
      <section className="py-5 bg-white border-bottom border-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold fs-1">Start commanding audiences in 3 steps</h2>
            <p className="text-muted">WellTalk matches and builds perfectly around your corporate scheduling boundaries.</p>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="bg-light p-4 h-100 border border-light step-process-card">
                <div className="fs-1 mb-3 step-icon-wrap"><i className="fa-solid fa-user-plus"></i></div>
                <h5 className="fw-bold">1. Build Profile</h5>
                <p className="text-muted small mb-0">Create your dynamic profile map and list current communication bottlenecks.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-light p-4 h-100 border border-light step-process-card">
                <div className="fs-1 mb-3 step-icon-wrap"><i className="fa-solid fa-book-open"></i></div>
                <h5 className="fw-bold">2. Select Track & Timing</h5>
                <p className="text-muted small mb-0">Use the interactive batch locator to allocate weekend or fast-track weekday rooms.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-light p-4 h-100 border border-light step-process-card">
                <div className="fs-1 mb-3 step-icon-wrap"><i className="fa-solid fa-video"></i></div>
                <h5 className="fw-bold">3. Access Stage Space</h5>
                <p className="text-muted small mb-0">Step directly onto active training stages or structured speech rooms daily.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE US */}
      <section className="py-5 bg-white">
        <div className="container py-3">
          <div className="row align-items-center g-5">
            <div className="col-md-6">
              <h2 className="fw-bold display-6 mb-4" style={{ fontWeight: "800" }}>Everything you need to talk flawlessly & naturally</h2>
              <div className="d-flex gap-3 mb-4">
                <div className="text-danger fs-4 list-brand-icon"><i className="fa-solid fa-circle-check"></i></div>
                <div>
                  <h6 className="fw-bold mb-1">80% Practical - Daily Stage Drills</h6>
                  <p className="text-muted small mb-0">We omit dry memorization. Every singular curriculum layout pushes you onto real podium infrastructure setups.</p>
                </div>
              </div>
              <div className="d-flex gap-3 mb-4">
                <div className="text-danger fs-4 list-brand-icon"><i className="fa-solid fa-circle-check"></i></div>
                <div>
                  <h6 className="fw-bold mb-1">Anytime Learning Resources</h6>
                  <p className="text-muted small mb-0">Access your documented evaluation maps, video captures, and worksheets on our centralized framework portal.</p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6">
              <div className="row g-4 text-center">
                <div className="col-6">
                  <div className="p-4 bg-light border border-light stat-metric-box">
                    <h2 className="fw-bold mb-1 metric-number">25K+</h2>
                    <span className="text-muted small">Alumni Base</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-4 bg-light border border-light stat-metric-box">
                    <h2 className="fw-bold mb-1 metric-number">95%</h2>
                    <span className="text-muted small">Success Conversion</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-4 bg-light border border-light stat-metric-box">
                    <h2 className="fw-bold mb-1 metric-number">200+</h2>
                    <span className="text-muted small">Corporate Mentors</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-4 bg-light border border-light stat-metric-box">
                    <h2 className="fw-bold mb-1 metric-number">4.9★</h2>
                    <span className="text-muted small">Platform Rating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL STUDENT REVIEWS */}
      <section className="py-5 bg-white border-bottom">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-4 text-center text-lg-start">
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-1 text-warning mb-2" style={{ fontSize: "0.85rem" }}>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
              </div>
              <h3 className="fw-bold text-dark mb-2" style={{ letterSpacing: "-0.5px" }}>Real Student Reviews</h3>
              <p className="text-muted small mb-0" style={{ maxWidth: "280px" }}>See how working professionals transformed their fear into fluent command.</p>
            </div>

            <div className="col-lg-8">
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="p-4 bg-white border h-100 wt-review-card">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white shadow-sm user-avatar-badge" style={{ width: "42px", height: "42px", background: "linear-gradient(135deg, #d32f2f 0%, #9e1c20 100%)", fontSize: "0.85rem" }}>
                        AS
                      </div>
                      <div>
                        <h6 className="m-0 fw-bold text-dark" style={{ fontSize: "0.92rem" }}>Aman Sharma</h6>
                        <span className="text-muted tiny" style={{ fontSize: "0.75rem" }}>Senior Systems Engineer</span>
                      </div>
                      <div className="ms-auto bg-white border rounded-pill px-2.5 py-0.5 text-warning fw-bold small shadow-xs" style={{ fontSize: "0.78rem" }}>
                        ★ 5.0
                      </div>
                    </div>
                    <p className="small mb-0 card-quote-text">
                      "Stage par jate hi mere haath kaanpne lagte the. Par WellTalk ki daily podium practice ne mera poora darr khatam kar diya. Truly incredible training model!"
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="p-4 bg-white border h-100 wt-review-card">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-dark shadow-sm user-avatar-badge" style={{ width: "42px", height: "42px", background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)", fontSize: "0.85rem" }}>
                        RV
                      </div>
                      <div>
                        <h6 className="m-0 fw-bold text-dark" style={{ fontSize: "0.92rem" }}>Riya Verma</h6>
                        <span className="text-muted tiny" style={{ fontSize: "0.75rem" }}>Corporate HR Consultant</span>
                      </div>
                      <div className="ms-auto bg-white border rounded-pill px-2.5 py-0.5 text-warning fw-bold small shadow-xs" style={{ fontSize: "0.78rem" }}>
                        ★ 5.0
                      </div>
                    </div>
                    <p className="small mb-0 card-quote-text">
                      "Mera communication bohot weak tha, par is program ke live exercises aur dynamic group drill setups ne meri corporate delivery aur delivery style ekdam polished kar di."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>    

      {/* 10. CALL TO ACTION (CTA) BANNER */}
      <section className="container my-5 text-white py-5 px-4 position-relative text-center main-footer-cta-banner">
        <div className="position-relative" style={{ zIndex: "2" }}>
          <h2 className="fw-bold mb-2 display-6">Ready to break your silence and speak naturally?</h2>
          <p className="opacity-90 mb-4 mx-auto" style={{ maxWidth: "500px" }}>Join thousands of working professionals executing fluent speeches today.</p>
          <Link to="/register" className="btn btn-light btn-lg px-5 py-3 fw-bold text-danger footer-banner-btn">
            Start Your Free Evaluation Now
          </Link>
        </div>
        <div className="position-absolute bg-white opacity-10 rounded-circle decoration-bubble-top"></div>
        <div className="position-absolute bg-white opacity-10 rounded-circle decoration-bubble-bottom"></div>
      </section>

    </div>
  );
}

export default memo(Home);