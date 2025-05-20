import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PityriasisLichenoidesEtVarioliformisAcutaPleva: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Pityriasis Lichenoides et Varioliformis Acuta (PLEVA) / Mucha-Habermann disease";
  const image = "/img/diseases/pityriasis-lichenoides-et-varioliformis-acuta-pleva.png";
  const description = `Pityriasis lichenoides et varioliformis acuta (PLEVA), also known as Mucha-Habermann disease, is a rare inflammatory skin disorder characterized by the sudden eruption of small, red-brown papules that may evolve into vesicles, pustules, or necrotic ulcers.
The exact cause is unknown, but it is considered an immune-mediated condition, possibly triggered by infections or hypersensitivity reactions. While PLEVA involves immune system activity, it is not classified as a confirmed autoimmune disease but is suspected to have immune-mediated mechanisms.`;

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
            <p>Small, red-brown papules that may develop into vesicles, pustules, or necrotic ulcers, lesions appearing in crops, itching or burning sensation in some cases, widespread distribution primarily on the trunk and proximal extremities, potential post-inflammatory hyperpigmentation, hypopigmentation, or scarring.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Pityriasis lichenoides chronica (PLC), lymphomatoid papulosis, viral infections (e.g., Epstein-Barr virus, varicella-zoster virus, HIV), bacterial infections (e.g., Group A streptococcus, Toxoplasma gondii), rare progression to cutaneous T-cell lymphoma.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>PLEVA can affect individuals of any age but is more common in children and young adults, with a slight male predominance. The exact prevalence is unknown due to its rarity. Potential risk factors include recent infections, immune system dysregulation, and genetic predisposition.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36256784/" target="_blank" rel="noopener noreferrer">Pityriasis Lichenoides Et Varioliformis Acuta (PLEVA)</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36688177/" target="_blank" rel="noopener noreferrer">Pityriasis Lichenoides Following SARS-CoV-2 Infection/Vaccination</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/38973067/" target="_blank" rel="noopener noreferrer">Immunophenotyping and viral studies in pityriasis lichenoides et varioliformis acuta lesions</a> (2024)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/38677323/" target="_blank" rel="noopener noreferrer">Pityriasis lichenoides: assessment of 41 pediatric patients</a> (2024)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PityriasisLichenoidesEtVarioliformisAcutaPleva;