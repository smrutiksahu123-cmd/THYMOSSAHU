
import React, { Suspense, lazy  } from "react";

import "./Homepage.css";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";

const Journey = lazy(() => import("../../components/Journey/Journey"));
const Testimonials = lazy(() => import("../../components/Testimonials/Testimonials"));


export const HomepageDesktop = (): React.JSX.Element => {
  
  return (
    <div className="homepage">
      <Navbar />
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
          <picture>
        <source srcSet="/img/hero-image-patient-doc.avif" type="image/avif" />
        <source srcSet="/img/hero-image-patient-doc.webp" type="image/webp" />
        <img
          src="/img/hero-image-patient-doc.png"
          alt="Doctor and patient"
          className="hero-image"
          width="760"
          height="507"
        />      
        </picture>
        </div>
      </header>

      {/* Section 1 - Proven success */}
      <section className="success-section">
        <h2 className="success-title">Proven Success</h2>
        <p className="success-subtext">Achieve Long Lasting Results in your Autoimmune Journey</p>
        <div className="success-content">
          <div className="success-left">
            <picture>
        <source srcSet="/img/thymos-happy-runner.avif" type="image/avif" />
        <source srcSet="/img/thymos-happy-runner.webp" type="image/webp" />
        <img src="/img/thymos-happy-runner.png" alt="Happy Runner" />
      </picture>
          </div>
          <div className="success-right">
            <div className="success-box"><strong>1.</strong> Receive comprehensive diagnoses and root cause analysis</div>
            <div className="success-box"><strong>2.</strong> Get personalized treatments based on clinical, psychological, emotional, and epigenetic factors</div>
            <div className="success-box"><strong>3.</strong> Have regular 1-on-1 virtual sessions with your autoimmune specialists to fine-tune treatment and reversal</div>
            <div className="success-box"><strong>4.</strong> Enjoy 24/7 access to autoimmune specialists from the comfort of your couch</div>
          </div>
          <div className="success-stats">
          <div className="stats-cards">
              {[
                {
                  title: "Symptoms",
                  subtitle: "Patient Results",
                  value: "80%",
                  note: "within 3 months"
                },
                {
                  title: "Inflammation",
                  subtitle: "Patient Results",
                  value: "67%",
                  note: "within 6 months"
                },
                {
                  title: "Health Burden",
                  subtitle: "Patient Results",
                  value: "80%",
                  note: "within 1 year"
                }
              ].map((stat, i) => (
                <div className="stat-card" key={i}>
                  <h3 className="stat-title">{stat.title}</h3>
                  <p className="stat-subtitle">{stat.subtitle}</p>
                  <div className="stat-metric">
                    <span className="down-arrow">↓</span>
                    <span className="stat-value">{stat.value}</span>
                  </div>
                  <p className="stat-note">{stat.note}</p>
                </div>
              ))}
          </div>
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
        <h2 className="services-title">Our Approach</h2>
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
              <div className="service-icon">
                <img src={`/img/${service.icon}`} alt={`Service ${index + 1}`} />
              </div>
              <div className="service-text">
                <div className="service-title">{service.title}</div>
                <div className="service-desc">{service.desc}</div>
              </div>
            </div>
          ))}
              <a className="learn-more-link" href="/our-approach">
                Learn More →
              </a>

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
<Suspense fallback={<div style={{ minHeight: 300 }}></div>}>
  <Journey />
</Suspense>

<Suspense fallback={<div style={{ minHeight: 300 }}></div>}>
  <Testimonials />
</Suspense>

<Footer />
    </div>
  );
};

export default HomepageDesktop;
