import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneProgesteroneDermatitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune progesterone dermatitis";
  const image = "/img/diseases/autoimmune-progesterone-dermatitis.png";
  const description = `A reaction to the progesterone hormone produced during the menstrual cycle, causing various eruptions to form on the skin.`;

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
            <p>Hives (urticaria), itchy inflammation from eczema, swelling under the skin from angioedema, and anaphylaxis (a life-threatening allergic reaction) may also occur.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Atopic dermatitis (eczema) or erythema multiforme.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>APD most commonly occurs in
females in their 30’s
and risk increases with use of
progesterone-only oral contraceptives
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34405830/" target="_blank" rel="noopener noreferrer">Autoimmune Progesterone Dermatitis: A Systematic Review</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33368681/" target="_blank" rel="noopener noreferrer">Autoimmune progesterone dermatitis in the adolescent population</a> (2021)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33811662/" target="_blank" rel="noopener noreferrer">Intradermal testing for autoimmune progesterone dermatitis: should we be basing the diagnosis on it?</a> (2021)</li>
<li><a href="https://www.jaad.org/article/S0190-9622(22)01169-0/fulltext" target="_blank" rel="noopener noreferrer">34468 Autoimmune progesterone dermatitis following infertility treatment</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36800518/" target="_blank" rel="noopener noreferrer">A focused report on progestogen hypersensitivity</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneProgesteroneDermatitis;