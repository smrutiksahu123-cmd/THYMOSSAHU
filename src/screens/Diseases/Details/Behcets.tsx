import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Behcets: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Behçet’s disease";
  const image = "/img/diseases/behcets.png";
  const description = `A systemic disease that manifests as blood vessel inflammation throughout the entire body. This inflammation impacts several organs including the skin, eyes, joints, intestines, lung, and central nervous system.`;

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
            <p>Sores in the mouth, on the skin, and on genitals, eye pain, blurred vision, joint swelling, swelling of the arms and legs, abdominal pain, diarrhea, headache, fever, disorientation, poor balance, and potentially stroke.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Psoriasis
and heart disease.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Behçets disease most commonly affects males and females in their
20’s an
d 30’s
, however, the disease has been found to be experienced
more severely by males
. Behçet’s was found to be more prevalent in the
Middle East and East Asia, including Turkey, Iran, Japan, and China
. Researchers have also found
genetic associations
with the disorder.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37525514/" target="_blank" rel="noopener noreferrer">Heat Shock Proteins in Behçet Syndrome</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35038644/" target="_blank" rel="noopener noreferrer">Immunopathogenesis of Behçet’s disease and treatment modalities</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37297843/" target="_blank" rel="noopener noreferrer">Behçet’s Disease Uveitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35661907/" target="_blank" rel="noopener noreferrer">Behçet’s disease with intestinal involvement: case-based review</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35987173/" target="_blank" rel="noopener noreferrer">Sex-specific analysis in Behçet’s disease reveals higher genetic risk in male patients</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37382445/" target="_blank" rel="noopener noreferrer">Microbiome and Behçet’s disease: a systematic review</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Behcets;