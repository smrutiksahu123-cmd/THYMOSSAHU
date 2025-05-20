import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ImmuneMediatedNecrotizingMyopathy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Immune-mediated necrotizing myopathy";
  const image = "/img/diseases/immune-mediated-necrotizing-myopathy.png";
  const description = `Characterized by proximal muscle weakness (muscles closest to the body’s midline), IMNM can exist in different subtypes depending on the presence of different autoantibodies in the blood.`;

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
            <p>Weakness in the proximal muscles, difficulty climbing stairs and standing up from a chair, difficulty lifting arms over the head, falling, and fatigue.
Symptoms differ in severity with each subtype. Anti-SRP myopathy typically has the most severe weakness and most prevalent extra-muscular features along with cardiac involvement.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Malignancies (autoantibody-negative IMNM), myocarditis (anti-SRP myopathy), and interstitial lung disease (anti-SRP myopathy).</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Exposure to statin
(a cholesterol-lowering drug) is thought to be a risk for anti-HMGCR myopathy.
Tumors
have also been identified as a potential trigger for developing autoantibody-negative IMNM.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.frontiersin.org/articles/10.3389/fimmu.2022.1019972/full" target="_blank" rel="noopener noreferrer">Anti-SRP immune-mediated necrotizing myopathy: A critical review of current concepts</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/abs/10.1002/mus.27435" target="_blank" rel="noopener noreferrer">Immune-mediated necrotizing myopathy: unusual presentations of a treatable disease</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/abs/pii/S1568997221002731" target="_blank" rel="noopener noreferrer">Immune-mediated necrotizing myopathy (IMNM): a mythological challenge</a> (2021)</li>
<li><a href="https://www.nature.com/articles/s41584-020-00515-9" target="_blank" rel="noopener noreferrer">Immune-mediated necrotizing myopathy: clinical features and pathogenesis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ImmuneMediatedNecrotizingMyopathy;