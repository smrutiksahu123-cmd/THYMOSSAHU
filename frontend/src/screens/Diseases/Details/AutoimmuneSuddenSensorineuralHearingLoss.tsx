import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneSuddenSensorineuralHearingLoss: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune sudden sensorineural hearing loss";
  const image = "/img/diseases/autoimmune-sudden-sensorineural-hearing-loss.png";
  const description = `Characterized by bilateral, (affecting both sides) rapidly progressive hearing loss that may occur suddenly or develop over several weeks to months.`;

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
            <p>Hearing loss, tinnitus (ringing in the ears), vomiting, nausea, ear blockage, and dizziness.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
,
multiple sclerosis
,
rheumatoid arthritis
, nodular polyarteritis, and
Crohn’s disease
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Having an
autoimmune disease
is the main risk factor, but the disease may also be triggered by
type II-IV allergic reactions
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35201274/" target="_blank" rel="noopener noreferrer">Assessment of Sudden Sensorineural Hearing Loss After COVID-19 Vaccination</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35434320/" target="_blank" rel="noopener noreferrer">Autoimmune thyroiditis in patients with sudden sensorineural hearing loss</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36867148/" target="_blank" rel="noopener noreferrer">[Autoimmune hearing loss and a chance of its development in children: literature review and own observations]</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35054488/" target="_blank" rel="noopener noreferrer">Effectiveness of Various Treatments for Sudden Sensorineural Hearing Loss-A Retrospective Study</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneSuddenSensorineuralHearingLoss;