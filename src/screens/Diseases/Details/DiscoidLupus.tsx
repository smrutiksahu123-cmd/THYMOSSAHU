import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const DiscoidLupus: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Discoid lupus";
  const image = "/img/diseases/discoid-lupus.png";
  const description = `A type of lupus that is limited to the skin and presents as coin-shaped lesions on the skin form, either localized (on the face, ears, scalp) or disseminated (above and below the neck).`;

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
            <p>Red, inflamed patches with a scaling and crusty appearance, skin peeling, thickening of the scalp and patches of hair loss.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Diabetes mellitus, scarring alopecia, and vasculitis. DLE
has been identified
to occur as a manifestation of
systemic lupus erythematosus (SLE)
in about 20% of patients.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females aged 40-60
,
African Americans
, and environmental factors including exposure to
UV rays
and
smoking
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34676640/" target="_blank" rel="noopener noreferrer">Pediatric discoid lupus erythematosus: Short report</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33598913/" target="_blank" rel="noopener noreferrer">Discoid lupus erythematosus solely involving the eyelids: case report and literature review</a> (2021)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34530493/" target="_blank" rel="noopener noreferrer">The role of interleukin-17 (IL-17) in the pathogenesis of discoid lupus erythematosus and lichen planopilaris: is immunohistochemistry for IL-17 a promising way to differentiate these entities?</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36156304/" target="_blank" rel="noopener noreferrer">Risk factors of progression from discoid lupus to severe systemic lupus erythematosus: a registry-based cohort study of 164 patients</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DiscoidLupus;