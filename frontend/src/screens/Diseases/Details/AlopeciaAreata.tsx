import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AlopeciaAreata: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Alopecia areata";
  const image = "/img/diseases/alopecia-areata.png";
  const description = `An unpredictable, transient, non-skin-scarring hair loss caused by destruction of hair follicles, which can eventually lead to the loss of all scalp hair (alopecia totalis) or all body hair (alopecia universalis).`;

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
            <p>Hair loss in circular or patchy spots, itchy or painful scalp, and the formation of tiny dents on nails.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Thyroid disease (hyperthyroidism and hypothyroidism),
systemic lupus erythematosus
,
ocular cicatricial pemphigoid
,
vitiligo
, atopic dermatitis,
psoriasis
,
diabetes
,
rheumatoid arthritis
and inflammatory bowel disease, psychiatric conditions including depression and anxiety.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Onset typically occurs
before the age of 20
, although it can affect all ages.
It has also been shown to affect males and females equally
. Although the exact cause of the disease is unknown, at least
20%
have relatives with alopecia, which implies that there is a genetic predisposition.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/38757870/" target="_blank" rel="noopener noreferrer">Risks of alopecia areata in long COVID: Binational population-based cohort studies from South Korea and Japan</a> (2024)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37511468/" target="_blank" rel="noopener noreferrer">Psychological Stress-InducedPathogenesisof Alopecia Areata: Autoimmune and Apoptotic Pathways</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37464249/" target="_blank" rel="noopener noreferrer">Comorbid Conditions Associated with Alopecia Areata: A Systematic Review and Meta-analysis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35162962/" target="_blank" rel="noopener noreferrer">Lifestyle Factors Involved in thePathogenesisof Alopecia Areata</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37381691/" target="_blank" rel="noopener noreferrer">Scalp hair regrowth is associated with improvements in health-related quality of life and psychological symptoms in patients with severe alopecia areata: results from two randomized controlled trials</a> (2023)</li>
<li><a href="https://link.springer.com/content/pdf/10.1007/s00403-023-02651-0.pdf" target="_blank" rel="noopener noreferrer">Ethnoracial disparities in alopecia areata clinical trials: a cross-sectional study with proposed recommendations.</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AlopeciaAreata;