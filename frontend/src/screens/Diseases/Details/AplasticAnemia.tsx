import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AplasticAnemia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Aplastic anemia";
  const image = "/img/diseases/aplastic-anemia.png";
  const description = `A blood disorder that occurs when bone marrow (where red and white blood cell and platelet production occurs) is attacked by autoantibodies. This results in the body having fewer white blood cells and platelets, causing fatigue, and lowering resistance to infection. This culminates in extreme thinning of the blood leading to uncontrolled bleeding.
Severity varies from person to person, from moderately low to very low blood counts. Diagnosis is based on clinical evaluations, testing for blood cell counts, and bone marrow biopsies.`;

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
            <p>Fatigue, weakness, shortness of breath, rapid/irregular heart rate, pale skin, frequent/prolonged infections, unexplained/easy bruising, nosebleeds, bleeding gums, skin rash, dizziness, headache, and fever.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Paroxysmal nocturnal hemoglobinuria
and Fanconi’s anemia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>High-dose
radiation/chemotherapy,
exposure to
toxic chemicals
, use of some
antibiotics
and
rheumatoid arthritis medication
, infections (such as
hepatitis
or
HIV
), pre-existing
autoimmune disorders
, and
pregnancy.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36940553/" target="_blank" rel="noopener noreferrer">Autoimmune pathogenesis, immunosuppressive therapy and pharmacological mechanism in aplastic anemia</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35791949/" target="_blank" rel="noopener noreferrer">[Somatic Mutations of Acquired Aplastic Anemia]</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35491054/" target="_blank" rel="noopener noreferrer">Aplastic anemia: Pathophysiology</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34404530/" target="_blank" rel="noopener noreferrer">Bone marrow transplantation for acquired aplastic anemia: What’s new</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AplasticAnemia;