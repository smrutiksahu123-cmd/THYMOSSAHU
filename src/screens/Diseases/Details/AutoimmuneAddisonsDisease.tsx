import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneAddisonsDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune Addison’s disease";
  const image = "/img/diseases/autoimmune-addisons-disease.png";
  const description = `AAD affects the function of the adrenal glands, which disrupts the production of several hormones including cortisol and aldosterone, which regulate stress response (fight or flight) and blood pressure.`;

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
            <p>Darkening of the skin (hyperpigmentation), extreme fatigue, salt cravings, weight loss, low blood sugar (hypoglycemia), gastrointestinal symptoms, fainting from low blood pressure, and abdominal pain.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Autoimmune polyglandular syndromes
, autoimmune thyroiditis (
Hashimoto’s
and atrophic hypothyroidism),
vitiligo
, premature ovarian failure,
type 1 diabetes
, and pernicious anemia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>AAD affects males and females
equally
and is most common in ages
30-50
.
Research
is ongoing to determine whether genetic factors can be a cause. In certain cases, non-immune causes such as
tuberculosis
can affect the adrenal glands and result in the emergence of AAD.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35411072/" target="_blank" rel="noopener noreferrer">The genetics of autoimmune Addison disease: past, present and future</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36140482/" target="_blank" rel="noopener noreferrer">New Approach to Addison Disease: Oral Manifestations Due to Endocrine Dysfunction and Comorbidity Burden</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36593594/" target="_blank" rel="noopener noreferrer">Newly diagnosed autoimmune Addison’s disease in a patient with COVID-19 with autoimmune disseminated encephalomyelitis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36227196/#:~:text=Individuals%20with%20AAD%20had%204.3,cortex%20in%20males%20with%20AAD." target="_blank" rel="noopener noreferrer">Brain structure in autoimmune Addison’s disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33955139/" target="_blank" rel="noopener noreferrer">Aggregation of autoimmunity in extended families of people with autoimmune Addison disease</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneAddisonsDisease;