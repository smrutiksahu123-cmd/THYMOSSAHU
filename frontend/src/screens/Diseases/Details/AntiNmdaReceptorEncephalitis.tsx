import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AntiNmdaReceptorEncephalitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Anti-NMDA receptor encephalitis";
  const image = "/img/diseases/anti-nmda-receptor-encephalitis.png";
  const description = `A form of encephalitis that occurs when the immune system attacks NMDA receptors in the brain, resulting in brain swelling and disruption of signaling pathways.`;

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
            <p>Confusion, hallucinations, delusional thinking, disinhibited behaviors, speech dysfunction, memory deficits, seizures, movement disorders, autonomic dysfunction, sleep disorders, and flu-like symptoms.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Researchers
have identified
scleroderma
,
multiple sclerosis
,
Sjögren’s syndrome
,
rheumatoid arthritis
, and
Hashimoto’s thyroiditis
as coexisting conditions.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females are
4 times more affected
than males. The typical
age
of onset is between 25 and 35 years old. Tumors, usually
teratoma found in the ovaries,
trigger the disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35429531/" target="_blank" rel="noopener noreferrer">A systematic review and quantitative synthesis of the long-term psychiatric sequelae of pediatric autoimmune encephalitis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35392089/" target="_blank" rel="noopener noreferrer">COVID-19, Anti-NMDA Receptor Encephalitis andMicroRNA</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35837405/" target="_blank" rel="noopener noreferrer">Clinical Characteristics of Anti- N-Methyl-d-Aspartate Receptor Encephalitis Overlapping with Demyelinating Diseases: A Review</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36628299/" target="_blank" rel="noopener noreferrer">Anti-NMDA Receptor Autoimmune Encephalitis: Diagnosis and Management Strategies</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AntiNmdaReceptorEncephalitis;