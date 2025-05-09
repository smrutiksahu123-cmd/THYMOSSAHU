import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneGastritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune gastritis";
  const image = "/img/diseases/autoimmune-gastritis.png";
  const description = `Characterized by the destruction of parietal cells, which are cells in the stomach that make stomach acid and a protein called intrinsic factor that is needed to absorb the essential vitamin B12, autoimmune gastritis causes vitamin B12 deficiency which can lead to subsequent illnesses such as anemia.`;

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
            <p>Gnawing or burning ache or pain (indigestion) in upper abdomen, nausea, vomiting, a feeling of fullness in the upper abdomen after eating, and malabsorption of iron, vitamin B12, or other micronutrients.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Pernicious anemia
, gastric polyps, and gastric adenocarcinoma.
More common in people with other autoimmune disorders, including
Hashimoto’s
,
type 1 diabetes
,
Crohn’s disease
,
sarcoidosis
,
Addison’s disease
, and
vitiligo
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>It is believed that the condition may be inherited in
autosomal dominant conditions
, meaning it can be caused by a DNA mutation. A bacterial infection such as
Helicobacter pylori,
or regular use of
painkillers
such as aspirin, ibuprofen (Advil, Motrin IB, others), and naproxen,
excessive drinking of alcohol
, or trauma caused by e.g., major surgery, injury, burns. Pre-existing diseases such as autoimmune thyroiditis and Type 1 diabetes can also contribute to autoimmune gastritis’s development.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37504250/" target="_blank" rel="noopener noreferrer">Update in Molecular Aspects and Diagnosis of Autoimmune Gastritis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35906165/" target="_blank" rel="noopener noreferrer">Autoimmune atrophic gastritis and coeliac disease: A case-control study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36762543/" target="_blank" rel="noopener noreferrer">Critical influence of cytokines and immune cells in autoimmune gastritis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37197906/" target="_blank" rel="noopener noreferrer">Autoimmune gastritis may be less susceptible to cancer development than Helicobacter pylori-related gastritis based on histological analysis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneGastritis;