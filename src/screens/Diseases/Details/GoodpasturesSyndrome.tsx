import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const GoodpasturesSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Goodpasture’s syndrome / anti-GBM / anti-TBM disease";
  const image = "/img/diseases/goodpastures-syndrome.png";
  const description = `Autoantibodies attack the lungs and kidneys and if left untreated this can quickly escalate to
glomerulonephritis
, kidney failure, or even death.`;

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
            <p>Bleeding in the lungs, fatigue, nausea, breathing issues, vomiting, pale skin, burning sensations when urinating, blood in the urine, protein in the urine, coughing, foamy urine, swelling of the legs, and high blood pressure.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hemoptysis, dyspnea, hypertension, arthritis, anemia, acute kidney failure, chronic kidney disease, heart disease, and respiratory failure.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Male sex
,
age between
20 and 30, or over 60
, having certain
genes
, and
environmental triggers
such as exposure to
chemicals or metallic dust,
viral infections
,
smoking
,
hair dyes,
hydrocarbon fumes
, or
certain medications
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36334986/" target="_blank" rel="noopener noreferrer">Autoimmunity in Anti-Glomerular Basement Membrane Disease: A Review of Mechanisms and Prospects for Immunotherapy</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37284681/" target="_blank" rel="noopener noreferrer">Atypical Anti-Glomerular Basement Membrane Disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37514968/" target="_blank" rel="noopener noreferrer">Subsequent COVID-19 Prophylaxis in COVID-19 Associated Glomerulopathies</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36427163/" target="_blank" rel="noopener noreferrer">Relationship between anti-GBM antibodies and kidney outcomes in patients with anti-GBM disease</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GoodpasturesSyndrome;