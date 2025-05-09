import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const HidradenitisSuppurativa: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Hidradenitis suppurativa";
  const image = "/img/diseases/hidradenitis-suppurativa.png";
  const description = `Characterized by painful subcutaneous lumps that can break open or result in tunnels under the skin. The most affected areas are typically those where sweat glands are located and where the skin rubs together (armpits, groin, buttocks, or breasts).`;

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
            <p>Blackheads that are in pairs or a double-barreled pattern, painful lumps the size of peas in the inner thighs, breasts, and buttocks, and tunnels under the skin that may have an odor and leak pus.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Depression, severe acne, acne conglobata, pilonidal cysts, Crohn’s disease, arthritis, and specific cancers including squamous-cell carcinoma, buccal cancer, and hepatocellular cancer.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females who are between the ages of 18 and 29
, those with a
family history
of the condition, and those who are
obese or smoke tobacco
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36232581/" target="_blank" rel="noopener noreferrer">Microbiome in Hidradenitis Suppurativa-What We Know and Where We Are Heading</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33493574/" target="_blank" rel="noopener noreferrer">Comorbidity screening in hidradenitis suppurativa: Evidence-based recommendations from the US and Canadian Hidradenitis Suppurativa Foundations</a> (2022)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10389144/" target="_blank" rel="noopener noreferrer">Pathogenesis of Hidradenitis Suppurativa: An Immunological Perspective</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HidradenitisSuppurativa;