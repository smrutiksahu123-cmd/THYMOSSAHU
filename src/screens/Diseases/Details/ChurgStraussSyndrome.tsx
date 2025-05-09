import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ChurgStraussSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Churg-Strauss syndrome";
  const image = "/img/diseases/churg-strauss-syndrome.png";
  const description = `EGPA, or Churg-Strauss Syndrome, is the inflammation of blood vessels (vasculitis), clustering of white blood cells, and development of granulomas (inflammatory nodular lesions). EGPA affects multiple organs including the lungs, kidneys, GI tract, nerves, skin, and heart.`;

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
            <p>Asthma, hay fever, weight loss, joint and muscle pain, fatigue, cough, benign growths in the nose (polyps), numbness and tingling, rash, abdominal pain, blood in urine or stools, and shortness of breath.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Asthma, kidney disease, sinusitis, polyneuropathy, and myocarditis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>A history of
asthma or nasal allergies
is the main risk factor for developing EGPA, and typically precedes EGPA onset by 5 to 9 years.</p>
        </section>

<section className="disease-section" key="For Medical Professionals">
            <h2>For Medical Professionals</h2>
            <p>Tune in to
this webcast
to hear expert faculty as they discuss:
EGPA diagnosis and patient assessment
Relating EGPA pathophysiology to treatment targets
The latest clinical trial data evaluating new and emerging therapies
Strategies for effective multidisciplinary management
Ask the Expert Q&A</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37331733/" target="_blank" rel="noopener noreferrer">Therapeutic Advances in Eosinophilic Granulomatosis with Polyangiitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37485186/" target="_blank" rel="noopener noreferrer">Familial Association of Granulomatosis With Polyangiitis: A Case-Based Review of Literature</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36413432/" target="_blank" rel="noopener noreferrer">Biologics for eosinophilic granulomatosis with polyangiitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33905106/" target="_blank" rel="noopener noreferrer">Neurological impact of eosinophilic granulomatosis with polyangiitis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36119110/" target="_blank" rel="noopener noreferrer">Environmental factors influencing the risk of ANCA-associated vasculitis</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ChurgStraussSyndrome;