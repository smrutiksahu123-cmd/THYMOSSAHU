import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ThyroidEyeDiseaseGravesOphthalmopathyThyroidAssociatedOrbitopathy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Thyroid eye disease / Graves’ ophthalmopathy / thyroid-associated orbitopathy";
  const image = "/img/diseases/thyroid-eye-disease-graves-ophthalmopathy-thyroid-associated-orbitopathy.png";
  const description = `Thyroid eye disease (TED), also known as Graves’ ophthalmopathy or thyroid-associated orbitopathy, is an autoimmune disorder that affects the muscles and tissues around the eyes. It is most commonly associated with
Graves’ disease
, an autoimmune condition that leads to hyperthyroidism, but can also occur in individuals with normal thyroid function or hypothyroidism due to
Hashimoto’s thyroiditis
. TED causes inflammation, swelling, and tissue remodeling in the orbit, leading to symptoms that can range from mild irritation to severe vision impairment.`;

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
            <p>Eye bulging (proptosis), redness, swelling, dryness, excessive tearing, light sensitivity, double vision (diplopia), eyelid retraction, eye pain or discomfort, and in severe cases, vision loss due to optic nerve compression.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Graves’ disease
,
Hashimoto’s thyroiditis
, hyperthyroidism, hypothyroidism,
myasthenia gravis
, and other autoimmune disorders.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>TED is strongly linked to autoimmune thyroid diseases, particularly Graves’ disease, which affects approximately 1 in 200 people. Around 25-50% of individuals with Graves’ disease develop some degree of TED. Risk factors include smoking (which significantly increases severity), female sex, middle age, genetic predisposition, and poorly controlled thyroid function. While TED is more common in individuals with hyperthyroidism, it can also occur in euthyroid or hypothyroid individuals.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/39947623/" target="_blank" rel="noopener noreferrer">Long-term Impact of Thyroid Eye Disease on Quality of Life: Insights from a Retrospective Cohort Study</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/39937544/" target="_blank" rel="noopener noreferrer">Role of biomarkers in South Indian Thyroid Eye Disease study (SITED)</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/39907649/" target="_blank" rel="noopener noreferrer">Thyroid autoantibodies in paediatric thyroid eye disease patients in an Australian population</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36346684/" target="_blank" rel="noopener noreferrer">Future Projections in Thyroid Eye Disease</a> (2022)</li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9359447/" target="_blank" rel="noopener noreferrer">Understanding Pathogenesis Intersects With Effective Treatment for Thyroid Eye Disease</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ThyroidEyeDiseaseGravesOphthalmopathyThyroidAssociatedOrbitopathy;