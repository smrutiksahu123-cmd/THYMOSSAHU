import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ErythemaNodosum: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Erythema nodosum";
  const image = "/img/diseases/erythema-nodosum.png";
  const description = `Erythema nodosum is a form of panniculitis (a disorder affecting the skin and its fatty tissue), which causes inflammation in the form of tender bumps under the skin.`;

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
            <p>Tender bumps on the shins (which may be red in appearance), fever, enlarged lymph nodes, and joint pain.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Crohn’s disease, ulcerative colitis, sarcoidosis, and malignancies are associated with or trigger erythema nodosum.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Risk factors
include sex (the disease predominately affects females), drug use, infections, and pregnancy.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35078214/" target="_blank" rel="noopener noreferrer">A case report of COVID-19-associated erythema nodosum: a classic presentation with a new trigger</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35811196/" target="_blank" rel="noopener noreferrer">The relationship between erythema nodosum and prognosis in systemic sarcoidosis: a retrospective cohort study</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36790486/" target="_blank" rel="noopener noreferrer">Erythema nodosum in children: a cohort study from a tertiary pediatric hospital in Italy</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36032615/" target="_blank" rel="noopener noreferrer">Clinical Characteristics of Patients with Erythema Nodosum and Risk of Relapse – a 17-Year Study</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ErythemaNodosum;