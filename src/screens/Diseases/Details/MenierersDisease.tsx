import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const MenierersDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Ménière’s disease";
  const image = "/img/diseases/menierers-disease.png";
  const description = `A chronic disease that affects the inner ear, though typically only one ear. The onset of symptoms is typically a result of fluid building up in the inner ear (specifically the labyrinth compartment of the inner ear that controls the human body’s balance and hearing capacities).`;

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
            <p>Recurrent sudden spells of vertigo (dizziness), hearing loss (may vary, but eventually becomes permanent), sensations of pressure in the ear, and ringing/buzzing/humming in the ear (tinnitus).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
,
psoriasis
,
rheumatoid arthritis
, and frequent migraines.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Having a previous viral infection, abnormal anatomic/physical blockage or previous trauma of the inner ear, noise pollution, having other autoimmune conditions, being older, being Caucasian, being female, and having a higher BMI
have all been found
to be risk factors for developing Meniere’s Disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.sciencedirect.com/science/article/abs/pii/S0385814620302777" target="_blank" rel="noopener noreferrer">Diagnostic and therapeutic strategies for Meniere’s disease of the Japan Society for Equilibrium Research</a> (2021)</li>
<li><a href="https://link.springer.com/article/10.1007/s00415-019-09431-9" target="_blank" rel="noopener noreferrer">Dissociation of caloric and head impulse tests: a marker of Meneire’s disease</a> (2021)</li>
<li><a href="https://www.thieme-connect.com/products/ejournals/abstract/10.1055/s-0039-3402065" target="_blank" rel="noopener noreferrer">Current understanding and clinical management of meniere’s disease: A systematic review</a> (2020)</li>
<li><a href="https://www.nature.com/articles/s41598-020-75404-y" target="_blank" rel="noopener noreferrer">Association between Meniere’s disease and thyroid diseases: a nested case-control study</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MenierersDisease;