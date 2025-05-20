import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneMyocarditis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune myocarditis";
  const image = "/img/diseases/autoimmune-myocarditis.png";
  const description = `Myocarditis is inflammation of the heart muscle, which reduces your heart’s ability to pump and causes heart arrhythmias. The specific underlying cause is currently unknown, but infection with a virus or drug reaction has been known to cause the condition.`;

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
            <p>Chest pain, abnormal heartbeat, shortness of breath, fatigue, fever, headaches, sore throat, leg swelling, and diarrhea.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Lupus
,
rheumatic fever
, Kawasaki disease, and amyloidosis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Having
20-51 years
of age,
being male
, having an autoimmune disease that
affects the heart
,
viral
and
bacterial
infections, taking
certain cancer therapeutics
, and having general inflammation are risk factors.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36351411/" target="_blank" rel="noopener noreferrer">Cardiac myosin-specific autoimmune T cells contribute to immune-checkpoint-inhibitor-associated myocarditis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36726197/" target="_blank" rel="noopener noreferrer">Inhibition of phosphoglycerate kinase 1 attenuates autoimmune myocarditis by reprogramming CD4+ T cell metabolism</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37243585/" target="_blank" rel="noopener noreferrer">Myocarditis and autoimmunity</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37511266/" target="_blank" rel="noopener noreferrer">Aggravation of TGFβ1-Smad Pathway and Autoimmune Myocarditis by Fungicide (Tebuconazole) Exposure</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37354779/" target="_blank" rel="noopener noreferrer">STING regulates the transformation of the proinflammatory macrophage phenotype by HIF1A into autoimmune myocarditis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneMyocarditis;