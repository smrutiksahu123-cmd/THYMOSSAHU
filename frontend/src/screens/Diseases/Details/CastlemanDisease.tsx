import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const CastlemanDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Castleman disease";
  const image = "/img/diseases/castleman-disease.png";
  const description = `Characterized by an overgrowth of cells in the body’s lymph nodes, Castleman disease can manifest in several different forms, affecting different parts of the body.`;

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
            <p>Unicentric Castleman disease
While many people never experience any signs or symptoms, some may experience enlarged liver/spleen, breathing problems, feelings of fullness/trouble eating, nausea, night sweats, fatigue, unintentional weight loss, and fever.
Multicentric Castleman disease
Enlarged lymph nodes in the neck, collarbone, underarm, and groin areas, susceptibility to serious infections, anemia, fevers, weight loss, fatigue, night sweats, and sensation problems caused by nerve damage.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>HIV, lymphoma, organ failure, Kaposi’s sarcoma, cancer, and anemia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>While the condition can impact people of any age, the average age of diagnosis for
unicentric Castleman disease is 30-40 and 50-60 for the multicentric form.
Males
are slightly more affected by multicentric Castleman disease than females. People
infected with HHV-8
or those who have certain forms of
cancer
also have an elevated risk for Castleman disease. Additionally, an
HIV
infection can make one’s experience with Castleman disease more severe (ACS).</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36219975/" target="_blank" rel="noopener noreferrer">Recent Advances in Castleman Disease</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35044513/" target="_blank" rel="noopener noreferrer">Castleman disease and TAFRO syndrome</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37419554/" target="_blank" rel="noopener noreferrer">Expert consensus on the integrated diagnosis of idiopathic multicentric Castleman disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35997567/" target="_blank" rel="noopener noreferrer">Idiopathic multicentric Castleman disease and associated autoimmune and autoinflammatory conditions: practical guidance for diagnosis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CastlemanDisease;