import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneMyelofibrosis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune myelofibrosis";
  const image = "/img/diseases/autoimmune-myelofibrosis.png";
  const description = `A form of non-cancerous myelofibrosis occurring with an autoimmune disease. Myelofibrosis occurs when abnormal blood cells and fibers build up in the bone marrow, causing severe anemia. If the condition is associated with a well-established autoimmune disease like systemic lupus erythematosus, it is referred to as secondary AIMF. On the other hand, primary AIMF refers to cases in which autoantibodies are present without a well-established autoimmune disorder.`;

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
            <p>The scarring in bone marrow caused by myelofibrosis results in anemia and thrombocytopenia. Symptoms include weakness, fatigue, and excessive bleeding.  Patients with secondary AIMF will also experience symptoms associated with their coexisting autoimmune disease.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
and
rheumatoid arthritis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>While risk factors for myelofibrosis include older age and chemical or radiation exposures, no specific risk factors have been identified with respect to AIMF.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36661251/" target="_blank" rel="noopener noreferrer">Pediatric autoimmune myelofibrosis: Experience from a large pediatric tertiary care center</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37515415/" target="_blank" rel="noopener noreferrer">An overlooked mimic? Autoimmune myelofibrosis-A scoping review of the literature</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/30256778/" target="_blank" rel="noopener noreferrer">Distinguishing autoimmune myelofibrosis from primary myelofibrosis</a> (2018)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33086960/" target="_blank" rel="noopener noreferrer">Autoimmune myelofibrosis associated with systemic lupus erythematosus: a case report</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneMyelofibrosis;