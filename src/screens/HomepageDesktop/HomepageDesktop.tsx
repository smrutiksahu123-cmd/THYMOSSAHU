import React, { useState } from "react";
import "./Homepage.css";

export const HomepageDesktop = (): React.JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [
    {
      name: "Kate",
      text:
        "Thymos is thorough, highly informative, gentle and calm. I felt a huge relief to know I had found a doctor who will truly work with me to get to the bottom of any health issue."
    },
    {
      name: "Linda",
      text:
        "I have been battling issues for years, seen several doctors, and Thymos zeroed right in on the problem by listening to my symptoms, studying my bloodwork and examination. They recommended easy to follow dietary changes and prescribed medical grade supplements, which have been transformative. It’s only been two weeks since my first appointment and I‘m feeling so much better."
    },
    {
      name: "Lea",
      text:
        "Anyone involved in any mysterious disease knows the challenges everyone faces. To have a medical team that genuinely care about their patients….it is Priceless. They go above and beyond to make any situation better, no matter what. They make time for everyone, always. Everyone’s situation is different and they treat everyone according to their specific needs and that’s the way it should be. They actually address your situation and it is priceless to be able to live a “normal life”."
    },
    {
      name: "Harry",
      text:
        "Thymos helped me discover the underlying causes of my symptoms and took the time to explain everything in detail and also answer lots of questions. They laid out a simple plan for addressing the causes with dietary changes without prescribing expensive medication."
    }
  ];
  
  
  return (
    <div className="homepage">
      <nav className="nav">
      <a href="https://thymoshealth.com" className="logo">
        <img src="/img/thymos-logo-flames.png" alt="Thymos Logo" className="logo-icon" />
      <span className="logo-text">Thymos Health</span>
      </a>
        {menuOpen ? (
        <div className="close-icon" onClick={() => setMenuOpen(false)}>
          ✕
        </div>
      ) : (
        <div className="hamburger" onClick={() => setMenuOpen(true)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}
        {/* Desktop Menu */}
        <div className="nav-left">
          <a href="#services">Our Services</a>
          {/* <a href="#">Science</a>
          <a href="#">About</a> */}
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
          <a href="#services">Our Services</a>
          {/* <a href="#">Science</a>
          <a href="#">About</a> */}
          <a href="#">Sign In</a>
          <button 
            className="quiz-btn"
            onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
            >Get Started</button>
        </div>

        {/* Desktop Right Side */}
        <div className="nav-right">
          <a href="#">Sign In</a>
          <button 
            className="quiz-btn"
            onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
            >Get Started</button>
        </div>
      </nav>
            
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-text">
          <h1>Specialty Autoimmune Care,<br />Without Compromise</h1>

          <p className="hero-subtext">
            <em>
              Convenient and collaborative care for all 150+ autoimmune disorders and mysterious diseases.
            </em>
          </p>

          <p>
            Our data-driven, whole-person approach treats the root cause of autoimmune disorders and optimizes your physical, emotional, and psychological well-being.
          </p>

          <button
            className="quiz-btn get-started-btn"
            onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
          >
            Get Started
          </button>

          <div className="hero-badges">
            <div className="badge">
              <span role="img" aria-label="trusted">👤</span> <strong>Trusted by Thousands</strong>
            </div>
            <div className="badge">
              <span role="img" aria-label="fsa">💲</span> <strong>HSA/FSA-Eligible</strong>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src="/img/hero-image-patient-doc.png"
            alt="Doctor and patient"
            className="hero-image"
          />
        </div>
      </header>

      {/* Section 1 - Proven success */}
      <section className="success-section">
        <h2 className="success-title">Proven Success</h2>
        <p className="success-subtext">Achieve Long Lasting Results in your Autoimmune Journey</p>
        <div className="success-content">
          <div className="success-left">
            <img src="/img/thymos-happy-runner.png" alt="Happy Runner" />
          </div>
          <div className="success-right">
            <div className="success-box"><strong>1.</strong> Receive comprehensive diagnoses and root cause analysis</div>
            <div className="success-box"><strong>2.</strong> Get personalized treatments based on clinical, psychological, emotional, and epigenetic factors</div>
            <div className="success-box"><strong>3.</strong> Have regular 1-on-1 virtual sessions with your autoimmune specialists to fine-tune treatment and reversal</div>
            <div className="success-box"><strong>4.</strong> Enjoy 24/7 access to autoimmune specialists from the comfort of your couch</div>
          </div>
          <div className="success-stats">
            <h3 className="stats-title">Our Statistics:</h3>
            <ul className="stats-list">
              <li>
                <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
                10K+ Patients Successfully Treated
              </li>
              <li>
                <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
                80% Symptom Reduction in 3 Months
              </li>
              <li>
                <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
                80% Reduction in Health Burden in 1 Year
              </li>
            </ul>
            <button
            className="quiz-btn get-started-btn"
            onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
          >
            Get Started
          </button>

          </div>
        </div>
      </section>

      {/* Section 2 - Our Servces */}
      <section id="services" className="services-section">
        <h2 className="services-title">Our Services</h2>
        <div className="services-grid">
          {[
            {
              title: "Compassionate Whole-Person Care",
              desc: "We provide comprehensive, integrative healthcare and drive results efficiently",
              icon: "thymos-services-icon-1.png",
            },
            {
              title: "Root Cause Analysis",
              desc: "We address the underlying causes of autoimmune disorders, other complex, chronic diseases, and corresponding symptoms.",
              icon: "thymos-services-icon-2.png",
            },
            {
              title: "Personalized Treatment",
              desc: "Treatment is customized to your unique body, mind, emotions, and epigenetics",
              icon: "thymos-services-icon-3.png",
            },
            {
              title: "Evidence-Based Integrative Medical Approach",
              desc: "We integrate the best of evidence-based Western and Eastern medicine to provide the most effective solutions.",
              icon: "thymos-services-icon-4.png",
            },
            {
              title: "Regular Virtual Check-Ins with Autoimmune Specialists",
              desc: "1-on-1 visits with our autoimmune specialists to drive optimal disease reversal",
              icon: "thymos-services-icon-5.png",
            },
            {
              title: "24x7 Health Tracking and Support",
              desc: "Access your personalized analytics, data insights, and support to help achieve your best health.",
              icon: "thymos-services-icon-6.png",
            },
          ].map((service, index) => (
            <div className="service-box" key={index}>
              <div className="service-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="service-icon">
                <img src={`/img/${service.icon}`} alt={`Service ${index + 1}`} />
              </div>
              <div className="service-text">
                <div className="service-title">{service.title}</div>
                <div className="service-desc">{service.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="services-cta-wrapper">
          {/* <button className="services-cta">See All Services →</button> */}
          <button
            className="quiz-btn get-started-btn"
            onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
          >
            Get Started
          </button>

        </div>
      </section>

{/* The Thymos Journey Section */}
      <section className="journey-section">
        <h2 className="journey-title">The Thymos Journey</h2>
        <p className="journey-subtext">Start your Thymos journey to being disease-free today.</p>
        <div className="journey-content">
          <div className="journey-steps">
            {[
              "Sign up and complete forms",
              "Get Labs Drawn",
              "Schedule First Virtual Visit and get a personalized plan tailored to you",
              "Reduce Symptoms with regular virtual visits and support from Thymos specialists",
              "Reverse Autoimmunity and Live Your Best Life",
            ].map((step, index) => (
              <div className="journey-step" key={index}>
                <img src="/img/thymos-journey-footprint.png" alt="Footprint" className="journey-icon" />
                <div className="journey-label">Step {index + 1}</div>
                <div className="journey-text">{step}</div>
              </div>
            ))}
          </div>
          <div className="journey-image">
            <img src="/img/thymos-happy-woman-journey.png" alt="Happy Woman Journey" />
          </div>
        </div>
        <button
            className="quiz-btn get-started-btn"
            onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
          >
            Get Started
          </button>

      </section>
      <section className="testimonials-section">
  <h2 className="testimonials-title">What Our Patients Say</h2>
  <div className="testimonials-carousel">
    {/* Left Arrow */}
    <button
      className="testimonial-arrow left"
      onClick={() =>
        setCurrentIndex((prev) =>
          prev > 0 ? prev - 1 : testimonials.length - 1
        )
      }
    >
      ‹
    </button>

    {/* Carousel Wrapper */}
    <div
      className="testimonials-wrapper"
      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
    >
      {testimonials.map((t, index) => (
        <div key={index} className="testimonial-card">
          <p className="testimonial-text">{t.text}</p>
          <p className="testimonial-name">— {t.name}</p>
        </div>
      ))}
    </div>

    {/* Right Arrow */}
    <button
      className="testimonial-arrow right"
      onClick={() =>
        setCurrentIndex((prev) =>
          prev < testimonials.length - 1 ? prev + 1 : 0
        )
      }
    >
      ›
    </button>
  </div>

  {/* Dot Indicators */}
  <div className="testimonials-dots">
    {testimonials.map((_, i) => (
      <span
        key={i}
        className={`dot ${i === currentIndex ? "active" : ""}`}
        onClick={() => setCurrentIndex(i)}
      />
    ))}
  </div>

  {/* Get Started CTA */}
  <button
    className="quiz-btn get-started-btn"
    onClick={() =>
      window.open("https://form.jotform.com/250676778229169", "_blank")
    }
  >
    Get Started
  </button>
</section>      

{/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Thymos Health. All rights reserved.</p>
      </footer>
    </div>
  );
};
