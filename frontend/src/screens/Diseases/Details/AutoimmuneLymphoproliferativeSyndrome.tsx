import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneLymphoproliferativeSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune lymphoproliferative syndrome";
  const image = "/img/diseases/autoimmune-lymphoproliferative-syndrome.png";
  const description = `Dysregulation of lymphocytes (immune system cells) results in overproduction and subsequent enlargement of the lymph nodes, spleen, and liver. Those who have ALPS tend to be at a higher risk of developing cancers that affect the immune system, and other autoimmune diseases that damage blood cells. ALPS is typically a result of inherited mutations of the
FAS
gene or a non-inherited mutation of the lymphocyte cells. The
FAS
gene is responsible for programming cell death; when this does not occur normally, a surplus of lymphocytes results, which attack different parts of the body.`;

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
            <p>Rashes, panniculitis, arthritis, vasculitis, mouth sores, premature ovarian failure, neurological damage, splenomegaly, and chronic noninfectious lymphadenopathy.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Autoimmune diseases including
autoimmune hemolytic anemia
, autoimmune thrombocytopenia (
Evans syndrome
), autoimmune neutropenia,
glomerulonephritis,
autoimmune hepatitis
, uveitis,
Guillain-Barré syndrome
, or urticaria. Cancers also tend to co-exist with ALPS, including various forms of lymphoma or carcinomas.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>A family history –
even if there is only one parent that passes down the mutated form of the
FAS
gene, the offspring can develop the condition.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36844186/" target="_blank" rel="noopener noreferrer">Autoimmune Lymphoproliferative Syndrome (ALPS) Disease and ALPS Phenotype: Are They Two Distinct Entities?</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36621650/" target="_blank" rel="noopener noreferrer">Revisiting autoimmune lymphoproliferative syndrome caused by Fas ligand mutations</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35059842/" target="_blank" rel="noopener noreferrer">ALPS, FAS, and beyond: from inborn errors of immunity to acquired immunodeficiencies</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33909886/" target="_blank" rel="noopener noreferrer">The challenge of early diagnosis of autoimmune lymphoproliferative syndrome in children with suspected autoinflammatory/autoimmune disorders</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneLymphoproliferativeSyndrome;