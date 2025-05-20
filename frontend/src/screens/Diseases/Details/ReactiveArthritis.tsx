import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ReactiveArthritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Reactive arthritis";
  const image = "/img/diseases/reactive-arthritis.png";
  const description = `Formerly referred to as
Reiter’s syndrome,
reactive arthritis causes inflammation in various joints in the body, especially the knees, feet, toes, hips and ankles. It typically develops following an infection (particularly sexually transmitted) or food poisoning.`;

  return (
    <div className="disease-detail-page">
      <Navbar />
      <main className="disease-detail-main">
        <section className="disease-hero">
          <div className="back-link">
            <a href="/conditions" className="back-to-list">
              ← Back to Disease List
            </a>
          </div>
          <h1>{name}</h1>
          {image && !imageError && (
            <img
              src={image}
              alt={name}
              className="disease-image"
              onError={() => setImageError(true)}
            />
          )}
          <p className="disease-description">{description}</p>
        </section>

        <section className="disease-section" key="Common Symptoms">
            <h2>Common Symptoms</h2>
            <p>Joint pain and stiffness, pain in heels, lower back, and/or buttocks, eye inflammation, cervix inflammation, prostate gland inflammation, enthesitis (inflammation of the enthesis, which is where a tendon or ligament attaches to bone), swollen toes/fingers, increased frequency of urination, discomfort when urinating, and rashes on soles and palms and mouth sores.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Iritis (inflammation of the colored part of your eye – the iris), prostatitis (inflammation of the prostate), salpingitis (inflammation of the fallopian tubes), vulvovaginitis (inflammation of the vagina), and keratoderma blennorrhagica (skin lesions).</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Male
sex, ages
20 – 40
, exposure to sexually transmitted bacteria; specific
genetic markers
(including HLA-B27).</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://journals.sagepub.com/doi/10.4997/jrcpe.2021.319" target="_blank" rel="noopener noreferrer">Reactive arthritis: A clinical review</a> (2021)</li>
<li><a href="https://journals.sagepub.com/doi/10.4997/jrcpe.2021.310" target="_blank" rel="noopener noreferrer">Corneal ulcer in reactive arthritis</a> (2021)</li>
<li><a href="https://link.springer.com/article/10.1007/s40588-020-00152-6" target="_blank" rel="noopener noreferrer">Reactive arthritis: Update</a> (2020)</li>
<li><a href="https://www.cureus.com/articles/45259-reactive-arthritis-after-covid-19-infection#!/" target="_blank" rel="noopener noreferrer">Reactive arthritis after COVID-19 infection</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ReactiveArthritis;