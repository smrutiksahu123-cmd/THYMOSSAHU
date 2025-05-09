import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AcquiredHemophilia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Acquired hemophilia";
  const image = "/img/diseases/acquired-hemophilia.png";
  const description = `A rare condition that occurs when the immune system attacks blood-clotting proteins known as Factor VIII, resulting in spontaneous bleeding.`;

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
            <p>Subcutaneous bleeding that causes excessive bruising,  as well as spontaneous bleeding in the muscles and soft tissues.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
,
rheumatoid arthritis
,
multiple sclerosis
,
Sjogren’s syndrome
, temporal arteritis, inflammatory bowel disease, diabetes, respiratory and dermatological diseases, and hematological malignancies.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>A variety of
pharmaceutical and infectious triggers
such as penicillin, antibiotics, and hepatitis B and C can cause acquired hemophilia. The disease is
more common in adults
than in children.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37206259/" target="_blank" rel="noopener noreferrer">Acquired hemophilia A (AHA) due to anti-SARS-CoV-2 vaccination: A systematic review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36766524/" target="_blank" rel="noopener noreferrer">Acquired Hemophilia A: An Update on the Etiopathogenesis, Diagnosis, and Treatment</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35945991/" target="_blank" rel="noopener noreferrer">Acquired Hemophilia Associated with Rheumatic Diseases: A Case-Based Systematic Review</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37317065/" target="_blank" rel="noopener noreferrer">RNA sequencing suggests that non-coding RNAs play a role in the development of acquired haemophilia</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AcquiredHemophilia;