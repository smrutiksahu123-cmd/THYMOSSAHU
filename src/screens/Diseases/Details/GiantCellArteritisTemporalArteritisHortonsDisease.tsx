import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const GiantCellArteritisTemporalArteritisHortonsDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Giant cell arteritis / temporal arteritis / Horton’s disease";
  const image = "/img/diseases/giant-cell-arteritis-temporal-arteritis-hortons-disease.png";
  const description = `Giant cell arteritis (GCA), also known as temporal arteritis or Horton’s disease, is a disease of the blood vessels. This condition alters blood vessel walls leading to poor blood circulation and vasculitis (inflammation of arteries). Some of the more specific artery walls damaged in this condition include the temporal arteries, which help supply the head and brain with blood.
At this time, what causes GCA is unknown, though there are
suspicions
that it is an autoimmune disease that involves the immune system attacking blood vessels.`;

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
            <p>Severe head pain and tenderness on the temples (which can randomly improve, worsen, or temporarily disappear over time), scalp tenderness, jaw pain, fever, flu-like symptoms, loss of appetite, fatigue, unintended weight loss, vision loss or double vision, as well as sudden and permanent loss of vision in one eye, and pain/stiffness in your neck, shoulders, or hips.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Polymyalgia rheumatica
, blindness, aortic aneurysms, strokes, and osteoporosis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Environmental and genetic factors as well as aging are believed to play a role in the condition’s development. GCA most commonly affects those
between 70 and 80.
Those under the age of 50 are rarely affected
. Another risk for people is their biological sex. Females are t
wo to six times more at risk of incidence
than males. Ancestry and racial/ethnic identities also seem to be relevant to the condition’s onset. Caucasians in
Northern European or Scandinavian populations
are more commonly affected by the condition. Those with
family histories (genetic predispositions) of the condition or those who have experienced polymyalgia rheumatica
also tend to develop the condition more commonly.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36656970/" target="_blank" rel="noopener noreferrer">Immunology of Giant Cell Arteritis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35296082/" target="_blank" rel="noopener noreferrer">Regulatory T Cells in Autoimmune Vasculitis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37534674/" target="_blank" rel="noopener noreferrer">C-reactive protein gene polymorphisms influence susceptibility and outcomes of biopsy-proven giant cell arteritis in Italian patients</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37483752/" target="_blank" rel="noopener noreferrer">Incidence of giant cell arteritis is associated with COVID-19 prevalence: A population-level retrospective study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37435729/" target="_blank" rel="noopener noreferrer">CTLA-4 Pathway Is Instrumental in Giant Cell Arteritis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GiantCellArteritisTemporalArteritisHortonsDisease;