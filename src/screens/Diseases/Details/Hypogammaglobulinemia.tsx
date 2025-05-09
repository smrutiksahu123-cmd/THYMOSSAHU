import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Hypogammaglobulinemia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Hypogammaglobulinemia";
  const image = "/img/diseases/hypogammaglobulinemia.png";
  const description = `Hypogammaglobulinemia occurs when the immune system dysfunctions to prevent the body from making sufficient immunoglobulins (antibodies), leading to recurrent infections, autoimmunity, allergies, and neoplasias (uncontrolled, abnormal growth of cells or tissues in the body).`;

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
            <p>Many individuals are asymptomatic, but signs and symptoms of the disorder are related to the chronic diseases and infections that form from the condition.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Inflammatory bowel disease (
Crohn’s disease
and
ulcerative colitis
), seronegative arthritis,
Sjögren’s syndrome
, uveitis, vasculitis, cytopenias,
vitiligo
, pneumonia, sinusitis, and tonsillitis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Studies
have found that the primary form of hypogammaglobulinemia is caused by chromosomal abnormalities or a genetic disorder, and the secondary form is caused by environmental factors, drugs, and infections. In addition,
studies
have found the condition to have a male predominance and to be more common in children and adolescents.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.sciencedirect.com/science/article/abs/pii/S2213219821011909" target="_blank" rel="noopener noreferrer">Hypogammaglobulinemia after chimeric antigen receptor (CAR) T-cell therapy: Characteristics, management, and future directions</a> (2022)</li>
<li><a href="https://www.tandfonline.com/doi/abs/10.1080/17474086.2022.2063833" target="_blank" rel="noopener noreferrer">Managing hypogammaglobulinemia in patients treated with CAR-T-cell therapy: key points for clinicans</a> (2022)</li>
<li><a href="https://www.frontiersin.org/articles/10.3389/fimmu.2021.671503/full" target="_blank" rel="noopener noreferrer">Rituximab associated hypogammaglobulinemia in autoimmune disease</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/abs/pii/S1568997220300094" target="_blank" rel="noopener noreferrer">Post-rituximab immunoglobulin M (IgM) hypogammaglobulinemia</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Hypogammaglobulinemia;