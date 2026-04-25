import React from "react";
import "./AboutUs.css";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";

const coreValues = [
    {
      title: "Patient-centered, comprehensive care",
      desc: "The patient is the most important person in the healthcare equation",
    },
    {
      title: "Accessibility",
      desc: "Everyone deserves access to the best healthcare",
    },
    {
      title: "Compassion",
      desc: "Empathy, care and understanding towards everyone",
    },
    {
      title: "Trust",
      desc: "Trust is built everyday with honesty, transparency, and reliability",
    },
    {
      title: "Uniqueness",
      desc: "Appreciate the individual characteristics of each person",
    },
    {
      title: "Partnership",
      desc: "Teamwork is essential to providing high-quality care",
    },
    {
      title: "Diversity & Inclusion",
      desc: "Committed to an inclusive environment at all times",
    },
    {
      title: "Continuous learning",
      desc: "Embracing the largest challenges as growth opportunities",
    },
    {
      title: "Social responsibility",
      desc: "Help people feel connected and live healthier lives",
    },
  ];
  
export const AboutUs = (): React.JSX.Element => {
  return (
    <div className="about-us-page">
      <Navbar />

      <section className="hero-aboutus">
        <h1>Thymos makes autoimmune healthcare accessible</h1>
        <p>
          We provide the best in comprehensive, whole person care that combines
          integrative Western and Eastern medicine with root cause medicine and
          personalized solutions tailored to your body, mind, and spirit’s unique
          needs.
        </p>
        <p className="subheadline-aboutus">Trusted by 5,000+ People</p>
      </section>

      <section className="meaning-section">
        <h2><strong>thymos. θυμός.</strong></h2>
        <p>
          Thymos is ancient Greek for courage, vitality, and spirit. It is the middle realm
          of consciousness – sitting between reason (logos) and desire (thelo). <br></br>It is the
          driving emotions of the human soul.
        </p>
        <p>
          Thymos is associated with our internal physiological processes of thought,
          emotion, volition, and motivation, ensuring the unity of mind, body and spirit.
        </p>
        <div className="meaning-tags">
          {[
            "Clinical medicine",
            "Psychology",
            "Emotions",
            "Motivations",
            "24x7 Availability",
          ].map((item, index) => (
            <span key={index} className="tag-box">{item}</span>
          ))}
        </div>
      </section>

      <section className="founder-section">
        <div className="founder-image">
          <picture>
        <source srcSet="/img/thymos-aboutus-payal1.avif" type="image/avif" />
        <source srcSet="/img/thymos-aboutus-payal1.webp" type="image/webp" />
        <img src="/img/thymos-aboutus-payal1.jpg" alt="Dr. Payal Bhandari" />
      </picture>
        </div>
        <div className="founder-text">
          <h2>Our Story</h2>
          <p>
            Thymos was founded by integrative functional medicine physician Dr. Payal
            Bhandari, MD. As a patient herself and mother of two daughters who have
            suffered with autoimmune disorders, she is not willing to accept anything
            less than solving these complex, mysterious issues at the root level.
          </p>
          <p>
            She launched the first nationally-recognized accountable care organization
            in San Francisco and built the largest private integrative functional medical
            center. Determined to find anything that could reverse her children’s
            condition, Dr. Bhandari went on a 15 year journey to understand the root
            cause of autoimmune disorders.
          </p>
          <p>
            She combines the best in scientifically based Western and Eastern Medicine
            to understand the root cause and tailor care based on each patient’s unique
            physical, emotional, psychological, and epigenetic profile. Dr. Bhandari has
            successfully treated more than 5,000 patients with various autoimmune
            disorders and complex, mysterious conditions.
          </p>
        </div>
      </section>

      <section className="mission-section">
  <div className="mission-content">
    <div className="mission-text">
      <p>
        We understand your struggles of not feeling heard by a healthcare provider or
        getting the right diagnosis and treatment in a timely manner.
      </p>
      <p>
        We are building the kind of healthcare we all deserve – compassionate,
        courageous, and inspiring. We drive data-driven diagnoses and personalized
        care that address diseases at the root cause.
      </p>
      <p>
        Ongoing tracking of your symptoms, wearable data, and diagnostic tests allows
        us to continuously optimize your care and prevent any terrible health outcomes.
      </p>
      <p>
        We are always by your side, helping you feel like your best self — physically,
        mentally, and emotionally.
      </p>
    </div>
    <div className="mission-image">
        <img src="/img/thymos-aboutus-struggles.png" alt="Patient support visual" />
    </div>
  </div>
</section>

      <section className="core-values-section">
        <h2>Our Core Values</h2>
        <div className="values-grid">
            {coreValues.map((value, idx) => (
                <div className="value-box" key={idx}>
                <div className="value-title">{value.title}</div>
                <div className="value-desc">{value.desc}</div>
                </div>
            ))}
        </div>      
      </section>

      <section className="leadership-section">
  <h2>Our Leadership</h2>
  <div className="leaders-grid">
    <div className="leader-profile">
      <picture>
        <source srcSet="/img/thymos-aboutus-payal1.avif" type="image/avif" />
        <source srcSet="/img/thymos-aboutus-payal1.webp" type="image/webp" />
        <img src="/img/thymos-aboutus-payal1.jpg" alt="Dr. Payal Bhandari" />
      </picture>
      <h3>Dr. Payal Bhandari, MD</h3>
      <p>Co-Founder, CEO</p>
      <ul>
        <li>Clinical medical, strategy, and operations experience</li>
        <li>@ SF Advanced Health, UCSF, Brown & Toland</li>
        <li>Launched first ACO in SF</li>
        <li>Launched SF’s largest private integrative medical center</li>
        <br></br>
      </ul>
      <a
        className="linkedin-link"
        href="https://www.linkedin.com/in/payal-bhandari-md/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="/img/linkedin-icon.avif" alt="LinkedIn" className="linkedin-icon" />
      </a>
    </div>

    {/* <div className="leader-profile">
      <picture>
        <source srcSet="/img/thymos-aboutus-abhi.avif" type="image/avif" />
        <source srcSet="/img/thymos-aboutus-abhi.webp" type="image/webp" />
        <img src="/img/thymos-aboutus-abhi.jpg" alt="Abhi Jha" />
      </picture>
      <h3>Abhi Jha</h3>
      <p>Co-Founder, CTO</p>
      <ul>
        <li>ML/AI, product, and engineering experience</li>
        <li>@ Qwark, McKesson, CVS, IBM</li>
        <li>Built one of the highest rated GLP-1 focused online pharmacies</li>
        <li>Led ML/AI platforms and teams at several Fortune 100 healthcare orgs</li>
        <br></br>
      </ul>
      <a
        className="linkedin-link"
        href="https://www.linkedin.com/in/abhishekjha/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="/img/linkedin-icon.avif" alt="LinkedIn" className="linkedin-icon" />
      </a>
    </div> */}

    <div className="leader-profile">
      <picture>
        <source srcSet="/img/thymos-aboutus-nilesh.avif" type="image/avif" />
        <source srcSet="/img/thymos-aboutus-nilesh.webp" type="image/webp" />
        <img src="/img/thymos-aboutus-nilesh.png" alt="Nilesh Bhandari" />
      </picture>
      <h3>Nilesh Bhandari</h3>
      <p>Co-Founder, COO</p>
      <ul>
        <li>Product, marketing, and ML experience</li>
        <li>@ IronPort/Cisco, Formation, Advanced Health Academy</li>
        <li>Developed behavior change solutions used by 100M+ people</li>
        <li>Created world’s most precise lab interpretation solution</li>
      </ul>
      <a
        className="linkedin-link"
        href="https://www.linkedin.com/in/nileshbhandari/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="/img/linkedin-icon.avif" alt="LinkedIn" className="linkedin-icon" />
      </a>
    </div>
  </div>
</section>

<section className="vision-section">
  <div className="vision-content">
    <div className="vision-text">
      <p>
        We envision a future where individuals are empowered to reverse debilitating
        diseases and take charge of their health.
      </p>
      <p>
        We are a team of healthcare visionaries, practitioners, and technologists who
        are passionate about making a positive impact on the lives of individuals,
        their families, and the healthcare industry as a whole.
      </p>
    </div>
    <div className="vision-image">
      <img src="/img/thymos-aboutus-vision.png" alt="Thymos Vision" />
    </div>
  </div>
</section>
<section className="join-section">
  <h2>Join Our Journey</h2>
  <p>
    If you feel inspired to help reverse diseases at the root causes, please join us
    on this transformational journey creating a healthier, more equitable world.
  </p>
  <div className="waitlist-signup">
    <p className="community-headline"><strong>Join #Thymos Health Community!</strong></p>
    <p>Sign up with your email address to join the waitlist and receive news and updates.</p>
    <button
      className="quiz-btn get-started-btn"
      onClick={() => window.open("https://form.jotform.com/250676778229169", "_blank")}
    >
      Sign Up
    </button>
    <p className="privacy-note">We respect your privacy.</p>
  </div>
</section>

      <Footer />
    </div>
  );
};

export default AboutUs;
