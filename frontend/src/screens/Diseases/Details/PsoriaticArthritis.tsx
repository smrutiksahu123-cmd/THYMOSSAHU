import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PsoriaticArthritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Psoriatic arthritis";
  const image = "/img/diseases/psoriatic-arthritis.png";
  const description = `A type of arthritis that develops after psoriasis. Cycles of flares and remission are common and treatment can help manage symptoms, but usually the condition does not entirely resolve.`;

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
            <p>Joint pain, stiffness, and swelling, swollen fingers and toes, foot pain, lower back pain, enthesitis (inflammation of the region where a tendon or ligament attaches to bone), and fatigue.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Cardiovascular disease, obesity and metabolic syndrome, diabetes, osteoporosis, malignancy, fatty liver disease, depression, anxiety, vision problems, skin cancer, inflammatory bowel disease, arthritis mutilans, gout, HIV.
Recent research
shows that inflammatory bowel disease (
Crohn’s disease
and
ulcerative colitis
) may lead to the development of psoriatic arthritis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Psoriasis
, a
family history
of PsA, being between
30 and 50
years of age,
cigarette smoking
,
obesity
, having the
HLA-B gene
and other genetic markers, being
male
, and
environmental triggers
(such as streptococcus or staph infections).</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://journals.sagepub.com/doi/10.1177/24755303221101843" target="_blank" rel="noopener noreferrer">Coverage of specialty drugs for psoriasis and psoriatic arthritis by commercial insurance companies</a> (2022)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/23247096211057702" target="_blank" rel="noopener noreferrer">Overlap of psoriatic arthritis and dermatomyositis</a> (2021)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/2475530320910814" target="_blank" rel="noopener noreferrer">Evaluation of a genetic risk score for diagnosis of psoriatic arthritis</a> (2020)</li>
<li><a href="https://link.springer.com/article/10.1007/s11926-020-0886-x" target="_blank" rel="noopener noreferrer">Complexities in genetics of psoriatic arthritis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PsoriaticArthritis;