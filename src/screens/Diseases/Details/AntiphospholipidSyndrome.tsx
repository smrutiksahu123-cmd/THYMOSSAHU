import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AntiphospholipidSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Antiphospholipid syndrome";
  const image = "/img/diseases/antiphospholipid-syndrome.png";
  const description = `Autoantibodies damage proteins that are attached to fat molecules (phospholipids) causing blood clots to form in the body’s arteries and veins and making the blood “stickier” than normal. This is dangerous because it causes an increased risk of abnormal blood clotting. APS is a systemic autoimmune disorder characterized by an increased risk for arterial, venous and/or microvascular thrombosis and various obstetric complications.`;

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
            <p>Chest pain and shortness of breath, pain, and swelling in the limbs, chronic headaches, speech changes, net-like rashes, upper body discomfort, nausea, and stroke.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Lupus
, cardiovascular diseases, cerebrovascular diseases,
rheumatoid arthritis
,
Sjögren’s syndrome
,
autoimmune hepatitis
, systemic
scleroderma
, thrombosis, kidney damage, and miscarriages.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Sex may be a possible risk factor given that APS has been shown to affect females
3 to 5 times
more than males; other autoimmune disorders such as
lupus
, and
infections
.  The use of
certain medications
such as hydralazine (blood pressure), quinidine, Dilantin (anti-seizure), and amoxicillin are other risk factors.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://ard.bmj.com/content/82/10/1258" target="_blank" rel="noopener noreferrer">2023 ACR/EULAR antiphospholipid syndrome classification criteria</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36849186/" target="_blank" rel="noopener noreferrer">Antiphospholipid syndrome: advances in diagnosis, pathogenesis, and management</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37275905/" target="_blank" rel="noopener noreferrer">High-throughput sequencing technology facilitates the discovery of novel biomarkers for antiphospholipid syndrome</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35122116/" target="_blank" rel="noopener noreferrer">Mechanisms of immunothrombosis and vasculopathy in antiphospholipid syndrome</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36571450/" target="_blank" rel="noopener noreferrer">Antiphospholipid syndrome, antiphospholipid antibodies, and stroke</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34985614/" target="_blank" rel="noopener noreferrer">Epidemiology of Antiphospholipid Syndrome in the General Population</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AntiphospholipidSyndrome;