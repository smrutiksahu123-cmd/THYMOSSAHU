import React from "react";
import "./OurApproach.css";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";

export const OurApproach = (): React.JSX.Element => {
  return (
    <div className="our-approach-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-mask">
          <picture>
        <source srcSet="/img/thymos-background-collage.avif" type="image/avif" />
        <source srcSet="/img/thymos-background-collage.webp" type="image/webp" />
        <img
            src="/img/thymos-background-collage.png"
            alt="Collage of faces"
            className="hero-background"
          />
      </picture>
          <div className="hero-overlay">
            <h1 className="hero-title">Proven Results</h1>
          </div>
        </div>
      </section>

      {/* Introductory Text Section */}
      <section className="intro-text-section">
        <p>
          Thymos Health has helped thousands of patients achieve lasting results in their autoimmune journey.
        </p>
        <p>
          Our scientifically-proven methodology combines clinical, psychological, emotional, and epigenetic information to address the root causes of disease and personalize treatments.
        </p>
        <p>
          Continual collaboration with Thymos autoimmune specialists optimizes care refinement and decreases the risks of inflammation, cancer cell growth, cardiovascular diseases complication, and multi-organ damage.
        </p>
        <p>
          This is how we address autoimmune disorders and other complex chronic diseases.
        </p>
      </section>

      {/* Services Section (copied from homepage) */}
      <section id="services" className="services-section">
        <h2 className="services-title">Our Approach</h2>
        <h3 className="intro-text-section">
          We give you more comprehensive information — and control — of your health.
          <br />
          Together, we transform illness to wellness.
        </h3>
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
        </div>
        {/* <h3 className="intro-text-section">
        Whether you’re waiting for answers or looking for effective solutions, Thymos can help you.  
          <br />
          <br />
          On average, patients see 4.8 specialists and struggle for more than 4.5 years to get a diagnosis. Thymos does it immediately. 
          <br />
          <br />
          Expensive, FDA-approved medications used by conventional specialists are effective in less than 35/100 of patients.  Thymos specialists-guided care is effective in 99/100 of patients. 
          </h3> */}
        <div>
      <section className="outcomes-comparison-section">
        <div className="outcomes-comparison-wrapper">
          <div className="outcomes-text">
            <p>
              Whether you’re waiting for answers or looking for effective solutions, Thymos can help you.
            </p>
            <p>
              On average, patients see 4.8 specialists and struggle for more than 4.5 years to get a diagnosis. Thymos does it immediately.
            </p>
            <p>
              Expensive, FDA-approved medications used by conventional specialists are effective in less than 35/100 of patients.
              Thymos specialists-guided care is effective in 99/100 of patients.
            </p>
          </div>
          <div className="outcomes-image">
          <img
            src="/img/thymos-frustrated-woman.png"
            alt="Frustrated woman looking for answers"
            className="outcomes-image-actual"
          />
          </div>
        </div>
      </section>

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
      <section className="image-testimonial-section">
        <div className="image-testimonial-container">
          <div className="testimonial-image-wrapper">
            <picture>
        <source srcSet="/img/thymos-ourapproach-testimonial.avif" type="image/avif" />
        <source srcSet="/img/thymos-ourapproach-testimonial.webp" type="image/webp" />
        <img
              src="/img/thymos-ourapproach-testimonial.png"
              alt="Testimonial from Linda"
              className="testimonial-image"
            />
      </picture>
          </div>
          <div className="testimonial-quote-wrapper">
            <div className="quote-mark">“</div>
            <p className="testimonial-quote">
            I had a huge health flare-up and was diagnosed by multiple specialists with a life-altering disease. According to them, the treatments would probably disable me and cause significant decline, which I was already experiencing. I was desperate and running out of hope.  Thymos saved my life with a kind, gentle, intuitive and scientific understanding of my body and the deep socio-emotional causes of my chronic pain, anxiety, and general suffering.  We are finally beginning to treat the root cause of all the other symptoms I've lived with for as long as I can remember. In my experience, the things I laughed off or wanted to ignore have proven to be so profoundly true that I can't really comprehend how all my other doctors seemed flummoxed. I can't really put my gratitude into words. I feel seen, safe, appreciated, and most importantly, like I am going to be ok, in a way that I don't think I’ve ever truly felt in my entire life. 

            </p>
            <div className="quote-author">— Mary</div>
            <div className="quote-mark end">”</div>
          </div>
        </div>
      </section>
      <section className="success-section">
        <h2 className="success-title">Thymos specialists diagnosed and helped 10,000+ patients achieve: </h2>
        <div className="success-content">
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
          <div className="stats-cards">
              {[
                {
                  title: "Digestive Issues",
                  subtitle: "Patient Results",
                  value: "82%",
                  note: "within 3 months"
                },
                {
                  title: "Premature Cell Death",
                  subtitle: "Patient Results",
                  value: "50%",
                  note: "within 6 months"
                },
                {
                  title: "Neuroinflammation",
                  subtitle: "Patient Results",
                  value: "65%",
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
          <div className="results-button-wrapper">
            <button
            className="quiz-btn get-started-btn"
            onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
          >
            Get Started
          </button>
          </div>
          </div>
        </div>
      </section>
 
      <Footer />
    </div>
  );
};

export default OurApproach;
