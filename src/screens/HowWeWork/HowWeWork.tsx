
import React from "react";
import "./HowWeWork.css";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";


export const HowWeWork = (): React.JSX.Element => {

  const faqData = [
    {
      question: "How is Thymos different from other providers?",
      answer:
        "Thymos autoimmune specialists directly diagnose your symptoms and diseases, address the root causes of your conditions, continually support your health journey, and employ a data-driven, whole-person approach to optimize your physical, emotional, and psychological well-being. Our approach reduces symptoms and reverses conditions at their source, as compared to managing symptoms."
    },
    {
      question: "Do you work with individuals who share my diagnosis or symptoms?",
      answer: (
        <>
          Yes, we specialize in autoimmune disease, autoimmune-like symptoms, or unexplained symptoms in patients’ health journeys. You can learn more about the conditions we support{" "}
          <a href="/conditions" target="_blank" rel="noopener noreferrer">here</a>.
        </>
      )
    },
    {
      question: "Who will I be meeting with?",
      answer:
        "Medical providers, who can diagnose all of your symptoms and create and support your specialized care plan."
    },
    {
      question: "Can Thymos order labs or advanced testing for me?",
      answer:
        "Yes, we order medically-necessary labs and advanced testing, including hormone panels, gut microbiome analysis, food sensitivities, heavy metals exposure, and environmental toxicology. Our specialists will work with you to determine which tests are recommended based on your symptoms and health goals. Testing is optional and is not included in the membership."
    },
    {
      question: "Will my insurance cover this program?",
      answer:
        "No, Thymos works directly for our patients and is 100% insurance-free with transparent pricing based on your specific symptom severity and treatment needs. There are no surprise deductibles or copays to worry about. While we don't accept traditional insurance, our services are FSA/HSA eligible."
    },
    {
      question: "Can I pay for my membership with HSA or FSA dollars?",
      answer:
        "Yes, you can. We accept payment from HSAs and FSAs using debit or credit cards."
    },
    {
      question: "What medication will be prescribed?",
      answer:
        "Thymos autoimmune specialists will prescribe medications, prescription-grade supplements, and over-the-counter medications as necessary to optimize your specific care. While they are often leveraged for a limited time basis, their use is strictly dependent on your specific situation and monitored on an ongoing basis."
    },
    {
      question: "How long do patients typically work with Thymos?",
      answer:
        "Most patients work with us actively for the first 12 months and then more infrequently. This time period is long enough for most patients to experience meaningful symptom reduction and objective health metric improvements to effectively address their diseases for the long term."
    },
    {
      question: "What if I need to cancel?",
      answer:
        "You can cancel your Thymos Health membership at any time. Our cancellation policy is detailed in our Terms of Use policy. If you decide to cancel, your autoimmune specialist will help you create a transition plan, so you can continue to work on your health goals, even if it’s not with us. And of course, we are always here if you wish to rejoin!"
    },
    {
      question: "How do I join Thymos?",
      answer:
        "Get started with our onboarding process to ensure the most efficient care possible."
    }
  ];
  
  return (
    <div className="homepage">
      <Navbar />
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-text">
          <h1>Dedicated autoimmune care to make lasting change</h1>

          <p className="hero-subtext">
            <em>
              Put the power of data and science to work for you and achieve your health goals.
            </em>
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
        <source srcSet="/img/howitworks-data-analysis.avif" type="image/avif" />
        <source srcSet="/img/howitworks-data-analysis.webp" type="image/webp" />
        <img
            src="/img/howitworks-data-analysis.png"
            alt="Data and Science"
            className="hero-image"
          />
      </picture>
        </div>
      </header>

      {/* Section 1 - Proven success */}
      <section className="success-section">
        <h2 className="success-title">The Thymos Health Journey</h2>
        <p className="success-subtext">Thymos Health supports you with the insights required to improve your health and make lasting changes. Your science-based care plan is tailored to your unique needs, so that we can help you achieve your health goals.        </p>
        <div className="success-content">
          <div className="success-steps">
            <div className="step-block">
                <div className="step-title">Step 1: Get Started</div>
                <div className="step-row">
                  <picture>
        <source srcSet="/img/journey-step-1.avif" type="image/avif" />
        <source srcSet="/img/journey-step-1.webp" type="image/webp" />
        <img className="step-image" src="/img/journey-step-1.png" alt="Step 1" />
      </picture>
                  <div className="success-box step-text">
                    Sign up, download the app, and complete your onboarding. Inputting your health data — including medical history, current symptoms, and any relevant diagnostic data — is essential for understanding the breadth of your health issues.
                  </div>
                </div>
            </div>          
            <div className="step-block">
                <div className="step-title">Step 2: Get Labs Drawn</div>
                <div className="step-row">
                  <picture>
        <source srcSet="/img/journey-step-2.avif" type="image/avif" />
        <source srcSet="/img/journey-step-2.webp" type="image/webp" />
        <img className="step-image" src="/img/journey-step-2.png" alt="Step 2" />
      </picture>
                  <div className="success-box step-text">
                  Appropriate labs will be ordered and assistance provided on getting the tests fulfilled at a local laboratory or have a phlebotomist come to you.  These labs are critical for Thymos Health specialists to drive to diagnoses and understand your overall health.
                  </div>
                </div>
            </div>          
            <div className="step-block">
                <div className="step-title">Step 3: Schedule First Virtual Visit</div>
                <div className="step-row">
                  <picture>
        <source srcSet="/img/journey-step-3.avif" type="image/avif" />
        <source srcSet="/img/journey-step-3.webp" type="image/webp" />
        <img className="step-image" src="/img/journey-step-3.png" alt="Step 3" />
      </picture>
                  <div className="success-box step-text">
                  Your Thymos Health specialist analyzes hundreds of underlying causes and develops a personalized care plan based on your health goals, preferences, and unique biology and epigenetics. Your treatment includes medication management, environmental toxicology exposure, nutrition, sleep hygiene, physical activity, stress management, and much more. 
                  </div>
                </div>
            </div>          
            <div className="step-block">
                <div className="step-title">Step 4: Reduce Symptoms And Make Progress</div>
                <div className="step-row">
                  <picture>
        <source srcSet="/img/journey-step-4.avif" type="image/avif" />
        <source srcSet="/img/journey-step-4.webp" type="image/webp" />
        <img className="step-image" src="/img/journey-step-4.png" alt="Step 4" />
      </picture>
                  <div className="success-box step-text">
                  You’ll have regular video visits and 24x7 messaging support with Thymos specialists to review progress and make treatment adjustments. Patients like you experience dramatic symptom reduction within 3 months.
                  </div>
                </div>
            </div>          
            <div className="step-block">
                <div className="step-title">Step 5: Live Your Best Life</div>
                <div className="step-row">
                  <picture>
        <source srcSet="/img/journey-step-5.avif" type="image/avif" />
        <source srcSet="/img/journey-step-5.webp" type="image/webp" />
        <img className="step-image" src="/img/journey-step-5.png" alt="Step 5" />
      </picture>
                  <div className="success-box step-text">
                  Patients like you experience transformative health improvement backed by the data, feel confident in the continued success, enjoy more energy, and participate in activities they love. 
                  </div>
                </div>
            </div>          

          </div>
          <div className="success-stats">
            <h3 className="stats-title">Is this relevant to me?</h3>
            <div className="step-text">
              <p>
                Convenient, personalized medical care for all 150+ autoimmune disorders and associated complex diseases by addressing their root causes.
              </p>
              <p>
                80% of our patients came after dealing with unexplained symptoms and 'doing everything right' yet still struggling with their health, despite seeing multiple conventional, holistic, and functional providers without results.
              </p>
              <p>
                100% of our patients finally feel seen, heard, and guided on their health journey.
              </p>
            </div>            
            <div>
            <a
              className="learn-more-link"
              href="/conditions"
              target="_blank"
              rel="noopener noreferrer"
            >
              Conditions Treated →
            </a>
            </div>

          </div>
          <div className="success-stats">
            <h3 className="stats-title">Does this really work?</h3>
            <div className="step-title">Yes, Thymos specialists diagnosed and helped 10,000+ patients achieve:   
            </div>
            <ul className="stats-list">
              <li>
                <picture>
        <source srcSet="/img/thymos-green-checkmark.avif" type="image/avif" />
        <source srcSet="/img/thymos-green-checkmark.webp" type="image/webp" />
        <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
      </picture>
                Symptom reduction within weeks
              </li>
              <li>
                <picture>
        <source srcSet="/img/thymos-green-checkmark.avif" type="image/avif" />
        <source srcSet="/img/thymos-green-checkmark.webp" type="image/webp" />
        <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
      </picture>
                80% Symptom reduction within 3 months 
              </li>
              <li>
                <picture>
        <source srcSet="/img/thymos-green-checkmark.avif" type="image/avif" />
        <source srcSet="/img/thymos-green-checkmark.webp" type="image/webp" />
        <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
      </picture>
                82% Digestive issue reduction within 3 months  
              </li>
              <li>
                <picture>
        <source srcSet="/img/thymos-green-checkmark.avif" type="image/avif" />
        <source srcSet="/img/thymos-green-checkmark.webp" type="image/webp" />
        <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
      </picture>
                67% Inflammation reduction within 6 months  
              </li>
              <li>
                <picture>
        <source srcSet="/img/thymos-green-checkmark.avif" type="image/avif" />
        <source srcSet="/img/thymos-green-checkmark.webp" type="image/webp" />
        <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
      </picture>
                50% Premature cell death (apoptosis) reduction within 6 months  
              </li>
              <li>
                <picture>
        <source srcSet="/img/thymos-green-checkmark.avif" type="image/avif" />
        <source srcSet="/img/thymos-green-checkmark.webp" type="image/webp" />
        <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
      </picture>
                65% Neuroinflammation reduction within 1 year  
              </li>
              <li>
                <picture>
        <source srcSet="/img/thymos-green-checkmark.avif" type="image/avif" />
        <source srcSet="/img/thymos-green-checkmark.webp" type="image/webp" />
        <img src="/img/thymos-green-checkmark.png" alt="checkmark" className="check-icon" />
      </picture>
                80% Total Health Burden reduction within 1 year  
              </li>
            </ul>
            <div>
            <a
              className="learn-more-link"
              href="/our-approach"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn More →
            </a>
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
      <section className="image-testimonial-section">
        <div className="image-testimonial-container">
          <div className="testimonial-image-wrapper">
            <picture>
        <source srcSet="/img/thymos-howwework-testimonial.avif" type="image/avif" />
        <source srcSet="/img/thymos-howwework-testimonial.webp" type="image/webp" />
        <img
              src="/img/thymos-howwework-testimonial.png"
              alt="Testimonial from Linda"
              className="testimonial-image"
            />
      </picture>
          </div>
          <div className="testimonial-quote-wrapper">
            <div className="quote-mark">“</div>
            <p className="testimonial-quote">
              I have been battling issues for years, seen several doctors, and Thymos zeroed right in on the problem by listening to my symptoms, studying my bloodwork and examination. They recommended easy to follow changes and prescribed medical grade supplements, which have been transformative. It’s only been two weeks since my first appointment and I‘m feeling so much better.
            </p>
            <div className="quote-author">— Linda</div>
            <div className="quote-mark end">”</div>
          </div>
        </div>
      </section>
      <section className="faq-section">
        <h2 className="faq-title">FAQ</h2>
        <div className="faq-list">
          {faqData.map((faq, index) => (
            <details key={index} className="faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

<Footer />
    </div>
  );
};

export default HowWeWork;
