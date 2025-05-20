import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const HurstsDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Hurst’s disease / acute hemorrhagic leukoencephalitis";
  const image = "/img/diseases/hursts-disease.png";
  const description = `AHLE, or Hurst’s disease, is a severe subtype of
acute disseminated encephalomyelitis (ADEM)
characterized by a rapidly progressive inflammation of the myelin sheath (the protective covering of nerves).`;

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
            <p>Flu-like symptoms, fatigue, fever, nausea, neck stiffness, headache, vomiting; seizures, and coma (less frequent).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Although case studies have identified patients diagnosed with
multiple sclerosis (MS)
and
novel influenza AH1N1
as being prone to developing AHLE, further research needs to be conducted to confirm these associations.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Unlike ADEM, AHLE is much
more common in adults
than children. The presence of flu-like symptoms also leads researchers to hypothesize that the cause is
viral or bacterial pathogens
. In addition,
respiratory tract infections
may precede AHLE.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37515041/" target="_blank" rel="noopener noreferrer">The Occurrence of Acute Disseminated Encephalomyelitis in SARS-CoV-2 Infection/Vaccination: Our Experience and a Systematic Review of the Literature</a> (2023)</li>
<li><a href="https://downloads.hindawi.com/journals/bmri/2022/6008375.pdf" target="_blank" rel="noopener noreferrer">Acute hemorrhagic leukoencephalitis (AHLE): A comprehensive review on causes, symptoms, link with COVID-19, diagnosis, and treatment</a> (2022)</li>
<li><a href="https://www.sciencedirect.com/science/article/abs/pii/S221103482030657X" target="_blank" rel="noopener noreferrer">Pseudotumoral lesion as a manifestation of acute hemorrhagic leukoencephalitis (Weston-Hurst syndrome)</a> (2020)</li>
<li><a href="https://www.frontiersin.org/articles/10.3389/fneur.2020.00899/full" target="_blank" rel="noopener noreferrer">Acute hemorrhagic leukoencephalitis: a case and systematic review of the literature</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HurstsDisease;