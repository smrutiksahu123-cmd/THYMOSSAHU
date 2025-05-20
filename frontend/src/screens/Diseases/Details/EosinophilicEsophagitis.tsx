import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const EosinophilicEsophagitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Eosinophilic esophagitis / eosinophilic gastroenteritis";
  const image = "/img/diseases/eosinophilic-esophagitis.png";
  const description = `Eosinophilic Esophagitis (EoE) is an immune system condition of chronic esophagus inflammation, marked by an abnormal presence of eosinophils (white blood cells) in the lining of the esophagus. It can be triggered by certain foods or airborne allergens. Though sometimes confused with GERD, it is not caused by acid reflux and does not respond to acid-neutralizing therapies. Though the exact cause is unknown, the growing evidence of
eosinophils playing a role in autoimmune diseases
and the classification of EoE being an
immunological tolerance disorder of the GI tract
has led experts to think EoE may be an autoimmune disease.`;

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
            <p>Difficulty eating and swallowing, decreased appetite, vomiting, chest pain, failure to grow (in children). In some cases narrowing of the esophagus can lead to food getting stuck in the throat (food impaction).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Celiac disease, Eosinophilic gastritis, enteritis, colitis, food, skin, and/or respiratory allergies, asthma, allergic rhinitis, atopic dermatitis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Most patients with EoE have a history of respiratory, food, or skin allergies.
Eosinophilic esophagitis is most common in
young men
, but is seen in all ages and sexes. There is a
strong genetic risk factor
. Most people with Eosinophilic Esophagitis have an
overexpressed eotaxin-3 gene
, though CAPN14 and TSLP genes are also thought to be involved.
Caucasian and non-hispanic white men
are at higher risk.</p>
        </section>

<section className="disease-section" key="First hand account">
            <h2>First hand account</h2>
            <p>Read ‘The Mystery of My Burning Esophagus’
in the
New York Times Magazine
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://jamanetwork.com/journals/jamapediatrics/article-abstract/2811153?utm_campaign=articlePDF&utm_medium=articlePDFlink&utm_source=articlePDF&utm_content=jamapediatrics.2023.4609" target="_blank" rel="noopener noreferrer">Maternal and Infant Antibiotic and Acid Suppressant Use and Risk of Eosinophilic Esophagitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35778876/" target="_blank" rel="noopener noreferrer">Eosinophilic esophagitis: Immune mechanisms and therapeutic targets</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36983260/" target="_blank" rel="noopener noreferrer">Eosinophilic Esophagitis-What Do We Know So Far?</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37497566/" target="_blank" rel="noopener noreferrer">Immunoglobulin G4 in eosinophilic esophagitis: Immune complex formation and correlation with disease activity</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37456790/" target="_blank" rel="noopener noreferrer">Food allergy: cause or consequence of pediatric eosinophilic esophagitis? Potential implications of ultraprocessed foods in prevention and management</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37274313/" target="_blank" rel="noopener noreferrer">Esophageal microflora in esophageal diseases</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EosinophilicEsophagitis;