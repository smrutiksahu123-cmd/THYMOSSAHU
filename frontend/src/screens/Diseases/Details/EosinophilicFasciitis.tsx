import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const EosinophilicFasciitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Eosinophilic fasciitis";
  const image = "/img/diseases/eosinophilic-fasciitis.png";
  const description = `Inflammation of the fascia (the tough band of tissue under the skin) along the arms and legs due to abnormal accumulation of white blood cells which causes skin swelling, thickening, and hardening. The symptoms typically impact both sides of the body but have also been seen to only impact one side.`;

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
            <p>Pain, swelling, inflammation of the skin (particularly on the arms and legs), venous grooving, reddening of the skin, limited mobility of affected areas, thickening/hardening of the skin, joints stuck in unnatural positions, localized areas of scleroderma, fatigue, weight loss, fever, malaise, weakness, muscle pain, joint pain, and bone pain.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Carpal tunnel syndrome, anemia, thrombocytopenia, and lymphoma.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>According to some
reports
, females have a higher incidence than males. Those between roughly
30 and 60 years old
are more commonly affected, but the disorder can occur at any age.
Caucasians
have been more greatly noted as having higher incidence. Being susceptible to
allergic
reactions is more commonly linked to eosinophilic fasciitis.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36768300/" target="_blank" rel="noopener noreferrer">Eosinophilic Fasciitis: Current and Remaining Challenges</a> (2023)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10028247/" target="_blank" rel="noopener noreferrer">Eosinophilic fasciitis following SARS-CoV-2 vaccination</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36130069/" target="_blank" rel="noopener noreferrer">Eosinophilic fasciitis (Shulman syndrome)-recognition of the histological spectrum allows for new insights into possible pathomechanisms</a> (2023)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9850172/" target="_blank" rel="noopener noreferrer">Autoimmune comorbidities and antibody markers associated with eosinophilic fasciitis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EosinophilicFasciitis;