import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const MyastheniaGravis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Myasthenia gravis";
  const image = "/img/diseases/myasthenia-gravis.png";
  const description = `When nerve impulse transmission is interrupted at the neuromuscular junction where nerve cells and muscles connect, due to acetylcholine receptors being blocked or destroyed by antibodies. Acetylcholine receptors activate muscle contractions; thus, their destruction prevents those contractions from occurring.`;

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
            <p>Weakness of the extrinsic ocular muscles and include drooping of the eyelids, blurred or double vision, difficulty swallowing, shortness of breath, impaired speech, and weakness in the arms, hands, fingers, legs, and neck. MG can also lead to respiratory failure.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Thyroiditis,
rheumatoid arthritis
,
systemic lupus erythematosus
, neuromyelitis optica spectrum disorder, and myocarditis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>MG can occur at any age and can impact both males and females
.
Early-onset MG is diagnosed before age 50, and occurs more commonly in females, whereas late-onset MG (over 50 years) arises mainly in males
.</p>
        </section>

<section className="disease-section" key="For Healthcare Providers (CME/CE credit)">
            <h2>For Healthcare Providers (CME/CE credit)</h2>
            <p>Evidence-Based Management of Generalized Myasthenia Gravis: Current Practices and Emerging Treatment Paradigms
Tune in as renowned experts discuss the underlying pathophysiology and diverse clinical manifestations of gMG, best diagnostic practices, the latest evidence on current and emerging treatments, and collaborative strategies to address the long-term, multisystemic impact of gMG.
This activity is delivered by
PRIME Education
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.thelancet.com/journals/laneur/article/PIIS1474-4422(21)00159-9/fulltext" target="_blank" rel="noopener noreferrer">Safety, efficacy, and tolerability of efgartigimod in patients with generalized myasthenia gravis (ADAPT): a multicentre, randomised, placebo-controlled, phase 3 trial</a> (2021)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7982252/" target="_blank" rel="noopener noreferrer">The epidemiology of myasthenia gravis</a> (2021)</li>
<li><a href="https://n.neurology.org/content/96/3/114.abstract" target="_blank" rel="noopener noreferrer">International consensus guidance for management of myasthenia gravis</a> (2020)</li>
<li><a href="https://www.thelancet.com/journals/laneur/article/PIIS1474-4422(20)30413-0/fulltext" target="_blank" rel="noopener noreferrer">COVID-19 associated risks and effects in myasthenia gravis (CARE-MG)</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MyastheniaGravis;