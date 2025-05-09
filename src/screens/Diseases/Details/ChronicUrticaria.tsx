import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ChronicUrticaria: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Chronic autoimmune urticaria";
  const image = "/img/diseases/chronic-urticaria.png";
  const description = `Urticaria is an allergic skin reaction that results in hives. When these hives appear for longer than six weeks and are recurrent over the course of months or years, the condition is classified as chronic.`;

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
            <p>Red or skin-colored welts that appear and fade repeatedly, as well as itching and painful swelling of the eyelids, lips, and throat.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
,
celiac disease
,
rheumatoid arthritis
, and
type 1 diabetes
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>More common in
adults
than in children. There is also a strong
female
predominance. Other risk factors include changes in the
environment, allergens, diet, and stress
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35667749/" target="_blank" rel="noopener noreferrer">Autoimmune chronic spontaneous urticaria</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36830946/" target="_blank" rel="noopener noreferrer">Prevalence of Autoimmune and Autoinflammatory Diseases in Chronic Urticaria: Pathogenetic, Diagnostic and Therapeutic Implications</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37515272/" target="_blank" rel="noopener noreferrer">How Infection and Vaccination Are Linked to Acute and Chronic Urticaria: A Special Focus on COVID-19</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37238937/" target="_blank" rel="noopener noreferrer">miRNAs’ Cross-Involvement in Skin Allergies: A New Horizon for thePathogenesis, Diagnosis and Therapy of Atopic Dermatitis, Allergic Contact Dermatitis and Chronic Spontaneous Urticaria</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35758973/" target="_blank" rel="noopener noreferrer">Correlation between regulatory T cells and autologous serum skin test among chronic spontaneous urticaria patients</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ChronicUrticaria;