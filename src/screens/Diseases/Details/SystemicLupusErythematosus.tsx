import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const SystemicLupusErythematosus: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Systemic lupus erythematosus";
  const image = "/img/diseases/systemic-lupus-erythematosus.png";
  const description = `SLE is the most common form of lupus
in which the immune system attacks its own healthy tissues resulting in widespread inflammation and tissue damage of joints, skin, brain, lungs, kidneys, and blood vessels.`;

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
            <p>Skin rashes, fatigue, low fevers, pain or swelling of the joints, lung problems, kidney problems, and heart problems.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Lupus nephritis
,
rheumatoid arthritis
, cardiovascular disease, osteoporosis,
Sjögren’s syndrome
, vascular disease,
Graves’ disease
, and
Hashimoto’s thyroiditis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>SLE has a greater risk of occurring in females, with a
9:1 female to male ratio of disease incidence
. Age is another risk factor, with diagnosis most commonly occurring between the ages of
15 and 44
. Studies have also shown a greater prevalence of SLE among
Blacks, Hispanic/Latino, and Asian populations
.</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>Roxanne’s Story: Mindfulness & Holistic Healing with Lupus</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/38164913/" target="_blank" rel="noopener noreferrer">A qualitative study of facilitators of medication adherence in systemic lupus erythematosus: Perspectives from rheumatology providers/staff and patients</a> (2024)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/38158990/" target="_blank" rel="noopener noreferrer">[Mental disorders in patients with systemic lupus erythematosus: association with activity and the course of rheumatic disease]</a> (2023)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/0961203320919872" target="_blank" rel="noopener noreferrer">Physiopathology of pain in systemic erythematosus lupus</a> (2020)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/0961203320906265" target="_blank" rel="noopener noreferrer">Severe hydralazine-induced lupus presenting as systemic lupus erythematosus</a> (2020)</li>
<li><a href="https://www.cureus.com/articles/29132-tumid-lupus-erythematosus-and-systemic-lupus-erythematosus-a-report-on-their-rare-coexistence#!/" target="_blank" rel="noopener noreferrer">Tumid lupus erythematosus and systemic lupus erythematosus: A report on their rare coexistence</a> (2020)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/0961203320978515" target="_blank" rel="noopener noreferrer">Systemic lupus erythematosus-related acute pancreatitis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SystemicLupusErythematosus;