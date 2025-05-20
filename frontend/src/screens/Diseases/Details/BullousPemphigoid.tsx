import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const BullousPemphigoid: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Bullous pemphigoid";
  const image = "/img/diseases/bullous-pemphigoid.png";
  const description = `A skin disease characterized by large fluid-filled blisters on the areas that flex, such as the lower abdomen, upper thighs, or armpits, due to autoantibodies targeting the skin.`;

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
            <p>Itchy skin (pre-blister formation), large, tough blisters along creases/folds in the skin, reddish/darker skin around blisters, eczema, rashes, and small mouth sores.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Psoriasis
,
lichen planus
,
diabetes
,
rheumatoid arthritis
,
ulcerative colitis
, and
multiple sclerosis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Risk increases with age as it typically only affects
older
individuals.
Males
tend to be more commonly affected than females. There are known
genetic predispositions
to the disease. Patients with
neurological diseases
, including strokes, dementia, Parkinson’s disease, and
psoriasis
are at increased risk. Certain
medications
,
injuries
, or
skin infections
can also be triggers.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37509055/" target="_blank" rel="noopener noreferrer">Eosinophils, Basophils, and Neutrophils in Bullous Pemphigoid</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37457698/" target="_blank" rel="noopener noreferrer">Comorbidity in bullous pemphigoid: up-date and clinical implications</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37416040/" target="_blank" rel="noopener noreferrer">Bullous Pemphigoid and Human Leukocyte Antigen (HLA)-DQA1: A Systematic Review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37386781/" target="_blank" rel="noopener noreferrer">Assessment of relationships between bullous pemphigoid and neurological diseases: A bidirectional two-sample Mendelian randomization study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34930674/" target="_blank" rel="noopener noreferrer">Bullous pemphigoid (BP) patients with selective IgG autoreactivity against BP230: Review of a rare but valuable cohort with impact on the comprehension of the pathogenesis of BP</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BullousPemphigoid;