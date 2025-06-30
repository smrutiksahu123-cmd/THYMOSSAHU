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
            <p>Arthritis is inflammation of the joints. Inflammation is known as the body’s attempt to protect itself from injury and aid with wound repair. Chronic arthritis can be harmful to multiple joints, the blood vessels, and various organs in the body. It is aggravated by lifestyle factors. 

Early signs of arthritis may be mistaken as vague ghost pains or some sort of injury, strain, or overuse of the joints. It may cause pain, stiffness, redness, and/or swelling in the joints, tendon, and/or ligament attached to a bone, lower back, and/or buttocks; inflammation of the eyes, bladder, cervix (women) or prostate gland (men), and rashes on soles and palms and mouth sores. Symptoms may decrease the full range of motion of the affected region and aggravate daily quality of life.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Iritis (inflammation of the colored part of your eye – the iris), prostatitis (inflammation of the prostate), salpingitis (inflammation of the fallopian tubes), vulvovaginitis (inflammation of the vagina), and keratoderma blennorrhagica (skin lesions). Other chronic diseases like diabetes, heart disease, stroke, liver problems, cancer, dementia, fibromyalgia, and autoimmune disease like thyroid disorder, multiple sclerosis, and rheumatoid arthritis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Male sex, ages 20 – 40 , exposure to sexually transmitted bacteria; specific genetic markers (including HLA-B27). According to the Centers for Disease Control and Prevention (CDC), 52.5 million people report having been diagnosed with some form of arthritis.</p>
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