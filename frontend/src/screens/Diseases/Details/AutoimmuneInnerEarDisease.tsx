import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneInnerEarDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune inner ear disease";
  const image = "/img/diseases/autoimmune-inner-ear-disease.png";
  const description = `Rapidly progressive hearing loss and/or dizziness caused by antibodies attacking the inner ear, usually occurring suddenly and beginning in one ear before spreading to both. Hearing decline over the course of a few months is often accompanied by tinnitus. Irreversible hearing loss may be prevented if caught early enough but AIED can be difficult to diagnose.`;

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
            <p>Dizziness, tinnitus, hearing loss, ear fullness, fever, malaise, fatigue, vertigo, and difficulty with recognizing words in conversation.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Tinnitus,
rheumatoid arthritis
, Cogan’s syndrome,
relapsing polychondritis
,
systemic lupus erythematosus
,
Wegener’s granulomatosis
,
polyarteritis nodosa
,
Sjogren’s syndrome
, and
Lyme disease
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Very few risk factors are known about AIED. Middle-aged
females
tend to be the most affected group and having
other autoimmune conditions
increases risk.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37380912/" target="_blank" rel="noopener noreferrer">Secondary autoimmune immune ear disease (AIED): a systematic review and meta-analysis on vestibular manifestations of systemic autoimmune and inflammatory disorders</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35463143/" target="_blank" rel="noopener noreferrer">Role of Inner Ear Macrophages and Autoimmune/Autoinflammatory Mechanisms in the Pathophysiology of Inner Ear Disease</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37058909/" target="_blank" rel="noopener noreferrer">Sex differences in autoimmune inner ear disease treatment and audiological outcomes</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36509432/" target="_blank" rel="noopener noreferrer">Disease-Modifying Antirheumatic Drugs in the Treatment of Autoimmune Inner Ear Disease: A Systematic Review and Meta-Analysis of Auditory and Vestibular Outcomes</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37062442/" target="_blank" rel="noopener noreferrer">Prevalence of immune-mediated inner ear disease in non-segmental vitiligo: A cross-sectional study</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneInnerEarDisease;