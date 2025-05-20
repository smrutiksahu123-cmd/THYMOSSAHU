import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmunePolyglandularSyndromes: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune polyglandular syndromes";
  const image = "/img/diseases/autoimmune-polyglandular-syndromes.png";
  const description = `A combination of endocrine and nonendocrine autoimmune diseases causing increased thyroid secretion and thyroid gland enlargement.`;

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
            <p>Symptoms vary according to the type:
APS I: oral thrush, diaper rash, cramping, spasms, weakness, diarrhea, nausea and vomiting, low blood pressure, and dehydration.
APS II: frequent urination, extreme thirst, constant hunger, weight loss, itching of the skin, changes in vision, low blood pressure, severe dehydration, enlarged thyroid gland in the neck, dull facial expression, puffiness and swelling around the eyes, and drooping eyelids.
APS III: puffy face, fatigue, enlarged thyroid gland in neck, puffiness and swelling around the eyes, drooping eyelids, weakness, extreme hunger, blurry vision, weight loss, shortness of breath, pins and needles sensations, patchy loss of skin color, and hair loss.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Type 1 diabetes
,
Graves’ disease
,
Hashimoto thyroiditis
,
Addison’s disease
,
vitiligo
,
alopecia areata
, hypogonadism, autoimmune liver disease, and pernicious anemia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Genetic factors
have been associated with all three APS.
Females
have also been found to be more affected in APS II and APS III.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36609775/" target="_blank" rel="noopener noreferrer">Type 3 autoimmune polyglandular syndrome (APS-3) or type 3 multiple autoimmune syndrome (MAS-3): an expanding galaxy</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36923755/" target="_blank" rel="noopener noreferrer">Autoimmune polyglandular syndrome type 2 and recurrent depression</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35182449/" target="_blank" rel="noopener noreferrer">Oral manifestations of autoimmune polyglandular syndrome type 1</a> (2022)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10364557/" target="_blank" rel="noopener noreferrer">Secondary membranous nephropathy associated to autoimmune polyglandular syndrome Type II</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmunePolyglandularSyndromes;