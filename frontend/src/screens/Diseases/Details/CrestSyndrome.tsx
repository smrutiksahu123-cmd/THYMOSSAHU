import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const CrestSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "CREST syndrome";
  const image = "/img/diseases/crest-syndrome.png";
  const description = `A systemic connective tissue disease characterized by the chronic hardening and tightening of the skin. CREST syndrome is a type of limited scleroderma.`;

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
            <p>Calcinosis (calcium deposits under the skin),
Raynaud’s phenomenon
(decreased blood flow to fingers or toes), esophageal dysfunction (acid reflux), sclerodactyly (thickening and tightening of the skin), and telangiectasia (dilated vessels on the skin or inside of the mouth).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Sjögren’s syndrome
,
SLE
, autoimmune thyroiditis, hypothyroidism,
rheumatoid arthritis
, cardiovascular disease,
type 1 diabetes
, fibromyalgia, isolated pulmonary artery hypertension, myocardium, and sclerosis of the GI tract.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Studies have found a greater prevalence of CREST syndrome in
females
,
African Americans, and Choctaw Native Americans
.
Exposure to silica
is an environmental factor associated with the disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34785028/" target="_blank" rel="noopener noreferrer">Symptom experience of limited cutaneous systemic sclerosis from the Patients’ perspective: A qualitative study✰,✰✰,★,★★</a> (2021)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35348643/" target="_blank" rel="noopener noreferrer">Phenotype of limited cutaneous systemic sclerosis patients with positive anti-topoisomerase I antibodies: data from the EUSTAR cohort</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35687922/" target="_blank" rel="noopener noreferrer">[18F]Sodium Fluoride PET has the potential to identify active formation of calcinosis cutis in limited cutaneous systemic sclerosis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37283596/" target="_blank" rel="noopener noreferrer">Hemorrhagic Cardiac Tamponade as a Complication of Limited Cutaneous Systemic Sclerosis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CrestSyndrome;