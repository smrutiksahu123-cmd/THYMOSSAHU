import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const SchmidtSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Schmidt syndrome";
  const image = "/img/diseases/schmidt-syndrome.png";
  const description = `Schmidt syndrome, also known as autoimmune polyendocrine syndrome type II (APS-II or APS2) and polyglandular autoimmune syndrome type 2 (PAS II or PAS2)
, affects several glands at once and causes decreased production of several essential hormones.
This syndrome is a combination of autoimmune primary adrenal insufficiency (
Addison’s disease
), autoimmune hypothyroidism/
Hashimoto’s
, and/or
type 1 diabetes
.`;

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
            <p>Symptoms are those of the underlying diseases, varying in combination:
Addison’s disease
: low blood pressure and increased water excretion that can lead to severe dehydration
Autoimmune hypothyroidism/Hashimoto’s
: enlarged thyroid gland in the neck, a dull facial expression, puffiness and swelling around the eyes, coarse and dry thinning hair, and drooping eyelids
Type 1 diabetes
: frequent urination, extreme thirst, constant hunger, weight loss, itching of the skin, and changes in vision</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Primary hypogonadism,
myasthenia gravis
, and
celiac disease
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Age between
30’s – 50
and
family history
of the disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/38077387/" target="_blank" rel="noopener noreferrer">A case report of anti-GAD65 antibody-positive autoimmune encephalitis in children associated with autoimmune polyendocrine syndrome type-II and literature review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37878416/" target="_blank" rel="noopener noreferrer">A 20-year study of autoimmune polyendocrine syndrome type II and III in Taiwan</a> (2023)</li>
<li><a href="https://www.cureus.com/articles/97229-atypical-case-of-schmidts-syndrome-in-a-young-male#!/" target="_blank" rel="noopener noreferrer">Atypical case of Schmidt’s syndrome in a young male</a> (2022)</li>
<li><a href="https://www.cureus.com/articles/105054-end-stage-renal-disease-in-a-patient-with-schmidts-syndrome-a-case-report#!/" target="_blank" rel="noopener noreferrer">End-stage renal disease in a patient with Schmidt’s syndrome: A case report</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SchmidtSyndrome;