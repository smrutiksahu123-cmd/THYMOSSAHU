import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const HashimotosThyroiditis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Hashimoto’s thyroiditis / autoimmune thyroiditis";
  const image = "/img/diseases/hashimotos-thyroiditis.png";
  const description = `The thyroid gland becomes inflamed, impairing its ability to produce thyroid hormones. This leads to a gradual decline in function and eventually an underactive thyroid, which
causes
many functions of the body to slow down.`;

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
            <p>Fatigue, increased sensitivity to cold, constipation, pale and dry skin, puffy face, irregular or heavy menstruation, brittle nails, hair loss, tongue enlargement, unexplained weight gain, depression, muscle aches, stiffness, and weakness, joint pain, and stiffness.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Addison’s disease
,
autoimmune hepatitis
,
Graves’ disease
,
autoimmune gastritis
,
autoimmune hypophysitis
,
juvenile idiopathic arthritis
,
celiac disease
,
SLE
,
pernicious anemia
,
rheumatoid arthritis
,
Sjogren’s syndrome
,
type 1 diabetes
,
vitiligo
, depression, and anxiety.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Having
pre-existing autoimmune diseases
, family members with Hashimoto’s, being
female
,
pregnant
, and/or being over
30
, and exposure to environmental factors such as
radiation
have all been found to increase the risk of developing Hashimoto’s thyroiditis.</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>KarlaMary’s Story: Finding Yourself After an Autoimmune Diagnosis
Monwabisi’s Story: Growing up with Vitiligo, Growing into Self-Acceptance</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37515444/" target="_blank" rel="noopener noreferrer">COVID-19-induced autoimmune thyroiditis: Exploring molecular mechanisms</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35743024/" target="_blank" rel="noopener noreferrer">Metabolic Characteristics of Hashimoto’s Thyroiditis Patients and the Role of Microelements and Diet in the Disease Management-An Overview</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36839399/" target="_blank" rel="noopener noreferrer">The Influence of Nutritional Intervention in the Treatment of Hashimoto’s Thyroiditis-A Systematic Review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34524590/" target="_blank" rel="noopener noreferrer">Hashimoto’s thyroiditis and coexisting disorders in correlation with HLA status-an overview</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37477680/" target="_blank" rel="noopener noreferrer">Association between Hashimoto’s thyroiditis and melanoma: a retrospective matched cohort study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36980259/" target="_blank" rel="noopener noreferrer">Molecular Mechanisms in Autoimmune Thyroid Disease</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HashimotosThyroiditis;