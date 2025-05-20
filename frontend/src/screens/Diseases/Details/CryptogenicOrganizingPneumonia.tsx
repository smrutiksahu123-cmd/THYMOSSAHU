import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const CryptogenicOrganizingPneumonia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Cryptogenic organizing pneumonia";
  const image = "/img/diseases/cryptogenic-organizing-pneumonia.png";
  const description = `A rare lung condition that affects the alveoli (air-exchange sacs), the walls of the small bronchi, and bronchioles (small airways). Symptoms appear when these tissues become inflamed and clogged with debris. COP is typically only diagnosed when all other possible explanations for illness have been eliminated. If the condition is left untreated, it can lead to severe lung damage.`;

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
            <p>Typically, flu-like symptoms are the first sign of COP. These may be accompanied by shortness of breath, dry cough, weight loss, chest pain, joint pain, night sweats, fever, chills, fatigue, and hemoptysis (coughing up blood).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
,
rheumatoid arthritis
,
scleroderma
,
primary biliary cirrhosis
,
ulcerative colitis
,
Crohn’s disease
, Sweet syndrome,
sarcoidosis
,
Behçhet disease
, and primary pulmonary lymphoma.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>COP typically affects people between the ages of
50 and 60
.
Autoimmune conditions or inflammatory diseases
(such as rheumatoid arthritis or
granulomatosis
) may also increase the risk of developing COP.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37153105/" target="_blank" rel="noopener noreferrer">Update on cryptogenic organizing pneumonia</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36790234/" target="_blank" rel="noopener noreferrer">Does cryptogenic organizing pneumonia change seasonal?</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36351562/" target="_blank" rel="noopener noreferrer">Scoping review: The state of research on cryptogenic organizing pneumonia therapeutics</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37417600/" target="_blank" rel="noopener noreferrer">Spontaneous resolution of cryptogenic organizing pneumonia: Observational study</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CryptogenicOrganizingPneumonia;