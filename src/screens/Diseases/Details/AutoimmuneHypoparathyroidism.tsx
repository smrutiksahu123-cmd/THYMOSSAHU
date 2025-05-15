import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneHypoparathyroidism: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune hypoparathyroidism";
  const image = "/img/diseases/autoimmune-hypoparathyroidism.png";
  const description = `A condition in which T-lymphocytes or autoantibodies attack and destroy the parathyroid glands, leading to reduced or absent levels of parathyroid hormone (PTH) and dysregulated blood calcium, phosphate, magnesium, and vitamin D levels.`;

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
            <p>Muscle cramps, tingling, seizure, irritability, confusion, anxiety, depression, irregular heart rhythm, hair loss, and brittle bones and nails.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Adrenal insufficiency, autoimmune thyroid disease, diabetes, anemia, vitiligo, cataracts, osteoporosis, celiac disease, hypogonadism, autoimmune hepatitis, and malabsorption or intestinal dysfunction.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Autoimmune hypoparathyroidism is more likely to develop in children or adolescence. Its prevalence is one in 90,000 to 200,000 people worldwide. Female sex is more frequently affected. Research has also indicated that family history of the disease is a risk factor. Autoimmune hypoparathyroidism is generally more common amongst Finnish, Sardinian, and Jewish populations, which have a high prevalence of the disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10364481/" target="_blank" rel="noopener noreferrer">Etiology and Pathophysiology of Hypoparathyroidism: A Narrative Review</a> (2023)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/10.1002/jbmr.4667" target="_blank" rel="noopener noreferrer">Hypoparathyroidism: Genetics and Diagnosis</a> (2022)</li>
<li><a href="https://www.sciencedirect.com/science/article/abs/pii/S1568997214000561" target="_blank" rel="noopener noreferrer">Diagnosis and classification of autoimmune parathyroid disease</a> (2014)</li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3405491/" target="_blank" rel="noopener noreferrer">Hypoparathyroidism in the Adult: Epidemiology, Diagnosis, Pathophysiology, Target-Organ Involvement, Treatment, and Challenges for Future Research</a> (2012)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneHypoparathyroidism;