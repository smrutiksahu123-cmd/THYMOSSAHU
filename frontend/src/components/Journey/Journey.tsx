import React from "react";

const Journey = (): React.JSX.Element => {
  return (
    <section className="journey-section">
      <h2 className="journey-title">The Thymos Journey</h2>
      <p className="journey-subtext">Start your Thymos journey to being disease-free today.</p>
      <div className="journey-content">
        <div className="journey-steps">
          {[
            "Sign up and complete forms",
            "Get labs drawn",
            "Schedule first consult and get a personalized plan",
            "Reduce symptoms with 1:1 consults and support from Thymos specialists",
            "Reverse Autoimmunity and live your best life",
          ].map((step, index) => (
            <div className="journey-step" key={index}>
              {/* <picture>
                <source srcSet="/img/thymos-journey-footprint.avif" type="image/avif" />
                <source srcSet="/img/thymos-journey-footprint.webp" type="image/webp" />
                <img src="/img/thymos-journey-footprint.png" alt="Footprint" className="journey-icon" />
              </picture> */}
              <div className="journey-label">Step {index + 1}</div>
              <div className="journey-text">{step}</div>
            </div>
          ))}
          {/* <a className="learn-more-link" href="/how-we-work">
            Learn More →
          </a> */}
        </div>
        <div className="journey-image">
          <picture>
            <source srcSet="/img/thymos-happy-woman-journey.avif" type="image/avif" />
            <source srcSet="/img/thymos-happy-woman-journey.webp" type="image/webp" />
            <img src="/img/thymos-happy-woman-journey.png" alt="Happy Woman Journey" />
          </picture>
        </div>
      </div>
      <div className="journey-buttons">
        <a href="/our-approach" className="btn journey-btn">Learn More</a>
        <a href="https://form.jotform.com/250676778229169" target="_blank" className="btn journey-btn">Get Started</a>
      </div>
    </section>
  );
};

export default Journey;
