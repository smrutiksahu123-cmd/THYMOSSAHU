import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Type1DiabetesInsulinDependentDiabetes: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Type 1 diabetes / insulin-dependent diabetes";
  const image = "/img/diseases/type-1-diabetes-insulin-dependent-diabetes.png";
  const description = `Historically called juvenile diabetes or insulin-dependent diabetes, T1D occurs when the body’s immune system attacks insulin-producing pancreatic beta cells (islets), causing the body to have insufficient insulin stores. These insufficient insulin levels hinder glucose from entering cells, negatively impairing the energy production process in the body.`;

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
            <p>Increased thirst and hunger, frequent urination, unintentional weight loss, irritability/mood changes, fatigue/weakness, blurred vision, and nausea/vomiting/stomach pains. In children, new incidents of bed-wetting are also common.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Celiac disease
, thyroid disorders (like
Hashimoto’s thyroiditis
or
Grave’s disease
),
Addison’s disease
,
vitiligo
,
polyglandular autoimmune syndromes (PAS)
,
autoimmune gastritis
, heart and blood vessel disease, neuropathy (nerve damage), nephropathy (kidney damage), eye damage, foot damage, skin and mouth conditions, and pregnancy complications.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>If you have
family members with T1D
, you are at a higher risk of having T1D, too. T1D incidence is highest in
Caucasians
with roots in northwestern parts of Europe. While T1D can develop at any age,
studies
frequently note that those between the ages of 4 and 7 or 10 and 14 are most commonly affected.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36983604/" target="_blank" rel="noopener noreferrer">Type 1 Diabetes Mellitus and Autoimmune Diseases: A Critical Review of the Association and the Application of Personalized Medicine</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37356724/" target="_blank" rel="noopener noreferrer">Type 1 diabetes and risk of heart failure: A systematic review and meta-analysis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37169308/" target="_blank" rel="noopener noreferrer">Youth with type 1 diabetes mellitus are more inactive and sedentary than apparently healthy peers: A systematic review and meta-analysis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36700969/" target="_blank" rel="noopener noreferrer">Do sex differences in paediatric type 1 diabetes care exist? A systematic review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36530444/" target="_blank" rel="noopener noreferrer">Fecal microbiota transplantation treatment of autoimmune-mediated type 1 diabetes: A systematic review</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35831242/" target="_blank" rel="noopener noreferrer">The global impact of COVID-19 pandemic on the incidence of pediatric new-onset type 1 diabetes and ketoacidosis: A systematic review and meta-analysis</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Type1DiabetesInsulinDependentDiabetes;