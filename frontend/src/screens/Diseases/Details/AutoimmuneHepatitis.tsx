import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneHepatitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune hepatitis";
  const image = "/img/diseases/autoimmune-hepatitis.png";
  const description = `Inflammation of the liver resulting from the immune system attacking liver cells. There are two types: Type 1 autoimmune hepatitis is the most common form, which is associated with other autoimmune diseases and can occur at any age. Type 2 autoimmune hepatitis is less common and affects younger children between the age of 2 and 14.`;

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
            <p>Fatigue, abdominal discomfort, jaundice, enlarged liver, spider angiomas (abnormal blood vessels on the skin), skin rashes, joint pains, light-colored stools, and loss of menstrual periods.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Primary biliary cirrhosis
,
celiac disease
,
rheumatoid arthritis
,
Hashimoto’s thyroiditis
,
antiphospholipid syndrome
, and
ulcerative colitis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Autoimmune hepatitis is
more common in females
than males, and the type 2 form of the disease occurs predominantly in younger females. A
history of other autoimmune diseases
also increases the risk.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35611859/" target="_blank" rel="noopener noreferrer">Noninvasive biomarkers for the diagnosis and management of autoimmune hepatitis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36093593/" target="_blank" rel="noopener noreferrer">Recent advances in the diagnosis and management of autoimmune hepatitis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35289983/" target="_blank" rel="noopener noreferrer">SARS-CoV-2 vaccination response in patients with autoimmune hepatitis and autoimmune cholestatic liver disease</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37331808/" target="_blank" rel="noopener noreferrer">Autoimmune hepatitis following COVID-19 vaccination: Clinical characteristics of 35 reported cases</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37160542/" target="_blank" rel="noopener noreferrer">Incorporating the Molecular Mimicry of Environmental Antigens into the Causality of Autoimmune Hepatitis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneHepatitis;