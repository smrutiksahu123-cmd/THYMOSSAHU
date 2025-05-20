import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const GravesDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Graves’ disease";
  const image = "/img/diseases/graves-disease.png";
  const description = `GD occurs when specific antibodies mistakenly bind to thyroid cells, overriding the
normal
regulation of the thyroid, causing the thyroid to produce and release excessive thyroid hormones (hyperthyroidism).`;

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
            <p>Weight loss, muscle weakness, hand tremors, rapid and irregular heartbeat, anxiety, decreased libido, heat sensitivity, diarrhea, goiter, weight loss, puffy eyes, trouble sleeping, irritability, and enlarged thyroid.
More rarely, eye and skin conditions occur.
One-third of people with GD will develop eye inflammation, and about 5% of affected individuals will experience severe or permanent vision issues
.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hashimoto’s disease
, subacute thyroiditis, silent thyroiditis, infectious thyroiditis, radiation-induced thyroiditis, postpartum thyroiditis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Having another autoimmune disease can exacerbate one’s risk of developing GD
. These include
rheumatoid arthritis
, pernicious anemia,
lupus
,
Addison’s disease
,
celiac disease
,
vitiligo
, and
type 1 diabetes
.
Additionally, having a
family history
of GD is a known risk factor.
Pregnancy
, having
recently given birth
, and
smoking cigarettes
have been found to increase one’s risk.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36459455/" target="_blank" rel="noopener noreferrer">Graves Disease and Inflammatory Bowel Disease: A Bidirectional Mendelian Randomization</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37152963/" target="_blank" rel="noopener noreferrer">Graves’ disease as a driver of depression: a mechanistic insight</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36828713/" target="_blank" rel="noopener noreferrer">Genotype-phenotype correlations in Graves’ disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36865531/" target="_blank" rel="noopener noreferrer">A cause-effect relationship between Graves’ disease and the gut microbiome contributes to the thyroid-gut axis: A bidirectional two-sample Mendelian randomization study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35220164/" target="_blank" rel="noopener noreferrer">Relapsed and newly diagnosed Graves’ disease due to immunization against COVID-19: A case series and review of the literature</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37536284/" target="_blank" rel="noopener noreferrer">Expansion of the immature B lymphocyte compartment in Graves’ disease</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GravesDisease;