import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const LichenPlanus: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Lichen planus";
  const image = "/img/diseases/lichen-planus.png";
  const description = `Characterized by inflammation of the mucous membranes in the mouth and of skin cells, resulting in the swelling and irritation of the skin, mouth, scalp, nails, and genitals.`;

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
            <p>Shiny purple flat bumps occurring on the forearm, wrists, or ankles, lacy patches of white dots in the mouth, hair loss, changes in scalp color, nail damage or loss, and sores in the mouth or genitals.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hepatitis C,
vitiligo
,
multiple sclerosis
,
alopecia areata
,
ulcerative colitis
, autoimmune thyroid diseases,
psoriasis
,
Sjogren’s syndrome
, and
dermatomyositis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Males and females both are equally likely to get lichen planus of the skin, however,
oral lichen planus is more common in females
. The condition is also more likely to develop in
middle-aged adults
.
Studies
have linked the usage of certain medications such as painkillers in causing lichen planus.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://academic.oup.com/ced/advance-article-abstract/doi/10.1093/ced/llad235/7222880" target="_blank" rel="noopener noreferrer">Prevalence and incidence of comorbid diseases and mortality risk associated with lichen planopilaris: a Korean nationwide population-based study</a> (2023)</li>
<li><a href="https://www.scielo.br/j/abd/a/TZFLhtvRczQLT4bkHCB7qRQ/?lang=en" target="_blank" rel="noopener noreferrer">Lichen planopilaris and frontal fibrosing alopecia: review and update of diagnostic and therapeutic features</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/abs/10.1111/dth.15137" target="_blank" rel="noopener noreferrer">Ocular involvement and complications of lichen planus, lichen planus pigmetosus, and lichen planopilaris: A comprehensive review</a> (2021)</li>
<li><a href="https://escholarship.org/uc/item/8pg5b33q" target="_blank" rel="noopener noreferrer">Linear lichen planus pigmentosus of the face with histological findings of lichen planopilaris– an uncommon variant of lichen planus</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LichenPlanus;