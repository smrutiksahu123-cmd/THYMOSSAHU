import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneAngioedema: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune angioedema";
  const image = "/img/diseases/autoimmune-angioedema.png";
  const description = `Autoimmune angioedema is an immune-mediated condition characterized by recurrent episodes of deep swelling in the skin, mucous membranes, or internal organs. Unlike hereditary angioedema, which is caused by genetic mutations, autoimmune angioedema happens when the immune system mistakenly attacks proteins that help control inflammation. This leads to excessive swelling because the body is unable to properly regulate fluid movement in tissues.`;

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
            <p>Swelling of the face, lips, tongue, throat, or extremities; abdominal pain; difficulty breathing due to airway swelling; and episodes that may occur spontaneously or be triggered by stress, infections, or medications.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
,
rheumatoid arthritis
,
Sjögren’s syndrome
,
chronic urticaria
,
immune thrombocytopenia
,
lymphoproliferative disorders
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Autoimmune angioedema is rare and often misdiagnosed. It primarily affects individuals with underlying autoimmune diseases. The presence of C1-inhibitor deficiency or autoantibodies against C1-esterase inhibitor is a key diagnostic marker. Women may be more frequently affected, as with many autoimmune conditions.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37109602/" target="_blank" rel="noopener noreferrer">Acquired Angioedema in Selected Neoplastic Diseases</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36569666/" target="_blank" rel="noopener noreferrer">Angioedema as a Rare Presentation of Systemic Lupus Erythematosus</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33895364/" target="_blank" rel="noopener noreferrer">Hormonal Effects on Urticaria and Angioedema Conditions</a> (2021)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33906826/" target="_blank" rel="noopener noreferrer">Chronic Urticaria and Recurrent Angioedema: Clues to the Mimics</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneAngioedema;