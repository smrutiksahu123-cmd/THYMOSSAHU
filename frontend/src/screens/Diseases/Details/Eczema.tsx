import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Eczema: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Eczema / atopic dermatitis";
  const image = "/img/diseases/eczema.png";
  const description = `Eczema involves chronic inflammation that leaves the skin covered in scaly, itchy lesions. These lesions crack and damage the skin’s outer barrier, which makes it more sensitive and prone to infection.`;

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
            <p>Dry skin, severe itchiness, red or brownish-gray patches on the hands, feet, ankles, wrists, neck, upper chest, eyelids, face, scalp, and inside the bend of elbows/knees, small bumps, thickened or cracked skin, and damage from scratching.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Asthma, depression, and anxiety.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Eczema tends to first develop in people
before the age of 5
and typically persists for years after, manifesting in periodic flare-ups.
Studies
have found that having a family history of eczema, allergies, hay fever, or asthma can increase the risk of developing this condition.
Environmental factors
(such as cold, dry weather conditions, skin irritants, or allergies) can also trigger flare-ups.
Females
are believed to be at a higher risk. Additionally,
African Americans
are more at risk than other races.</p>
        </section>

<section className="disease-section" key="For Healthcare Providers (CME/CE credit)">
            <h2>For Healthcare Providers (CME/CE credit)</h2>
            <p>Improving Equitable Care in Atopic Dermatitis: Incorporating Insights From Patients With Skin of Color
Tune into this insightful discussion in which renowned dermatologists examine the diagnosis and treatment of atopic dermatitis in patients with skin of color. These experts will share pivotal insights gained from a recent survey of patients conducted in partnership with the Allergy & Asthma Network. They will also explore differences in the presentation of AD in darker skin types, the evolving pharmacologic landscape, and strategies to improve equitable access to care. Effective approaches to engage in shared decision-making and personalize treatment among diverse patients will also be explored.
This activity is delivered by
PRIME Education
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37538318/" target="_blank" rel="noopener noreferrer">Prevalence of excessive daytime sleepiness among patients with atopic dermatitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36428114/" target="_blank" rel="noopener noreferrer">Novel insights into atopic dermatitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36792449/" target="_blank" rel="noopener noreferrer">Biomarkers in atopic dermatitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36621338/" target="_blank" rel="noopener noreferrer">Comorbidities of atopic dermatitis-what does the evidence say?</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36214830/" target="_blank" rel="noopener noreferrer">Mendelian Randomization Analysis Reveals a Complex Genetic Interplay among Atopic Dermatitis, Asthma, and Gastroesophageal Reflux Disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36695076/" target="_blank" rel="noopener noreferrer">Prevalence of and association between atopic dermatitis and food sensitivity, food allergy and challenge-proven food allergy: A systematic review and meta-analysis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Eczema;