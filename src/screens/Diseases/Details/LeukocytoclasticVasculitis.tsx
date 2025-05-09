import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const LeukocytoclasticVasculitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Leukocytoclastic vasculitis";
  const image = "/img/diseases/leukocytoclastic-vasculitis.png";
  const description = `Leukocytoclastic vasculitis (LCV) is an immune-mediated condition that results in inflammation of small blood vessels. While not formally considered an autoimmune disease, LCV is often triggered by an abnormal immune response.`;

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
            <p>Clusters of purpura (raised purple-red spots) form bilaterally on the body, causing low-grade fevers, malaise, weight loss, muscle pain, and joint pain.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Rheumatoid arthritis
, inflammatory bowel disease (
Crohn’s disease
and
ulcerative colitis
),
systemic lupus erythematosus
, and
Sjögren’s syndrome
are known co-existing conditions. Malignancies have also been associated with LCV, but this occurs less frequently.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>LCV is
reported
to occur equally in males and females but is more prevalent in adults.
Studies
have also found that the condition may also be induced by the use of certain medications or by a virus.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.mdpi.com/2077-0383/11/3/739" target="_blank" rel="noopener noreferrer">Clinical maigestations of leukocytoclastic vasculitis, treatment, and outcome in patients with ulcerative colitis: A systematic review of the literature (2022)</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/dth.15279" target="_blank" rel="noopener noreferrer">Leukocytoclastic vasculitis after COVID-19 vaccination (2021)</a> (2021)</li>
<li><a href="https://link.springer.com/article/10.1007/s11739-021-02688-x" target="_blank" rel="noopener noreferrer">Diagnosis and management of leukocytoclastic vasculitis (2021)</a> (2021)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1002/ccr3.3596" target="_blank" rel="noopener noreferrer">Cutaneous leukocytoclastic vasculitis secondary to COVID-19 infection: A case report (2020)</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LeukocytoclasticVasculitis;