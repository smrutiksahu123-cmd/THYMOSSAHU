import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const GiantCellMyocarditis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Giant cell myocarditis";
  const image = "/img/diseases/giant-cell-myocarditis.png";
  const description = `Giant cell myocarditis is a rare and severe form of myocarditis characterized by severe inflammation in the heart muscle. It happens when the immune system mistakenly attacks the heart, leading to damage and the buildup of large, abnormal cells called giant cells.`;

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
            <p>Heart palpitations, chest pain, shortness of breath, swollen ankles, extreme tiredness.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hashimoto’s thyroiditis
,
rheumatoid arthritis
,
myasthenia gravis
, Takayasu’s arteritis, pernicious anemia, inflammatory bowel disease (
Crohn’s disease
and
ulcerative colitis
),
discoid lupus erythematosus
and
autoimmune hepatitis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>The condition is associated with other autoimmune diseases in approximately 20% of giant cell myocarditis cases
. The incidence rate has been reported in 0.007-0.067% of populations worldwide, with less than 300 reported cases since its distinction from myocarditis in 1905.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37534129/" target="_blank" rel="noopener noreferrer">Inhibition of NETosis via PAD4 alleviated inflammation in giant cell myocarditis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34434981/" target="_blank" rel="noopener noreferrer">Immune Checkpoint Inhibitors Mediated Lymphocytic and Giant Cell Myocarditis: Uncovering Etiological Mechanisms</a> (2021)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35957785/" target="_blank" rel="noopener noreferrer">Giant cell myocarditis following COVID-19 successfully treated by immunosuppressive therapy</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35996829/" target="_blank" rel="noopener noreferrer">Cardiac sarcoidosis and giant cell myocarditis after COVID-19 infection</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GiantCellMyocarditis;