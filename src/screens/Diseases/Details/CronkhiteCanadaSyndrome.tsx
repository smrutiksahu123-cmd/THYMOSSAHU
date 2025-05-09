import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const CronkhiteCanadaSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Cronkhite-Canada syndrome";
  const image = "/img/diseases/cronkhite-canada-syndrome.png";
  const description = `CCS is a non-hereditary disease affecting the gastrointestinal tract, with a possible autoimmune etiology. It is primarily characterized by the formation of polyps, or abnormal tissue growths.`;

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
            <p>Changes in taste and loss of smell, polyps in the stomach, small intestine, colon, and less frequently in the esophagus, chronic or recurring watery diarrhea, abdominal discomfort, feeling of general ill health (cachexia), malnutrition, nausea and vomiting, alopecia, loss of fingernails, and hyperpigmentation (darker spots on the skin).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>SLE
,
rheumatoid arthritis
,
autoimmune thyroiditis
, and
scleroderma
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>CSS affects more men than women, with
a 3:2 ratio reported
in the literature.  In addition, the condition’s age of onset occurs in the
early 60’s
.</p>
        </section>

<section className="disease-section" key="Case Report">
            <h2>Case Report</h2>
            <p></p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35678525/" target="_blank" rel="noopener noreferrer">The genomic landscape of Cronkhite-Canada syndrome: Possible clues for pathogenesis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36781513/" target="_blank" rel="noopener noreferrer">Cronkhite-Canada syndrome: treatment responses and improved overall survival</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35040784/" target="_blank" rel="noopener noreferrer">Endoscopic and Pathological Characteristics of Cronkhite- Canada Syndrome: A Retrospective Analysis of 76 Cases</a> (2022)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9811305/" target="_blank" rel="noopener noreferrer">Cronkhite-Canada Syndrome Mimicking COVID-19-related Symptoms</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CronkhiteCanadaSyndrome;