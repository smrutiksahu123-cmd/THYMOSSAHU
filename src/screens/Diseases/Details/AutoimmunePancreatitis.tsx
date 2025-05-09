import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmunePancreatitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune pancreatitis";
  const image = "/img/diseases/autoimmune-pancreatitis.png";
  const description = `Also known as immunoglobulin G4-related disease, AIP is caused by an immune system attack on the pancreas which causes chronic inflammation, enlargement, or a mass in the pancreas. The subtypes of AIP are known as type 1 and type 2, and affect different parts of the body. Type 1 affects multiple organs; the pancreas, liver bile ducts, salivary glands, kidneys, and lymph nodes, while Type 2 only affects the pancreas.`;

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
            <p>Dark urine, pale and/or floating stool, nausea and vomiting, loss of appetite, unexplained weight loss, painless jaundice, upper abdomen and/ or middle back pain, weakness, and extreme fatigue.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Jaundice,
ulcerative colitis
, diabetes, pancreatic and bile duct stricture, pancreatic calcifications or stones, and pancreatic exocrine insufficiency.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>AIP Type 1:
Males
aged
60 -70
.
AIP Type 2:
Younger age; usually over
40
, affecting
males and females
at equal rates. The frequency of both types varies according to
geographical location
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37503771/" target="_blank" rel="noopener noreferrer">Autoimmune pancreatitis associated with inflammatory bowel diseases: A retrospectively bidirectional case-control study in China</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37283545/" target="_blank" rel="noopener noreferrer">Autoimmune pancreatitis in patients with inflammatory bowel disease – a real-world multicentre collaborative ECCO CONFER study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36293522/" target="_blank" rel="noopener noreferrer">Autoimmune Pancreatitis: FromPathogenesisto Treatment</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34670874/" target="_blank" rel="noopener noreferrer">Type 2 Autoimmune Pancreatitis: Consensus and Controversies</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37121818/" target="_blank" rel="noopener noreferrer">Autoimmune pancreatitis and micronutrients</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmunePancreatitis;