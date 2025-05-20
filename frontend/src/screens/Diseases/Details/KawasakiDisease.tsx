import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const KawasakiDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Kawasaki disease";
  const image = "/img/diseases/kawasaki-disease.png";
  const description = `Kawasaki disease, also known as mucocutaneous lymph node syndrome, primarily affects children and is characterized by inflammation of medium-sized arteries throughout the body, particularly the coronary arteries, which can lead to heart complications. The condition also impacts the lymph nodes, skin, and mucous membranes of the nose, mouth, and throat. With early treatment, most children recover without long-term issues.
Kawasaki disease is considered an immune-related disease, though its exact cause remains unknown.`;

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
            <p>Symptoms of Kawasaki disease typically evolve over time and can appear in three phases:
Phase 1:
High fever (above 102.2°F) lasting more than three days, red eyes, rash on the body and genitals, red cracked lips, swollen red tongue, swollen neck lymph nodes, and irritability.
Phase 2:
Peeling skin on hands and feet, joint pain, diarrhea, vomiting, and abdominal pain.
Phase 3:
Gradual symptom resolution, though fatigue may persist for weeks.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Coronary artery dilation and aneurysms may occur if the condition worsens without treatment.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Children
under five years old
, particularly
boys
, are at the highest risk.
Asian
and
Pacific Islander
children have a higher incidence of Kawasaki Disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.nature.com/articles/s41467-022-30357-w" target="_blank" rel="noopener noreferrer">An artificial intelligence-guided signature reveals the shared host immune response in MIS-C and Kawasaki disease (2022)</a> (2022)</li>
<li><a href="https://www.nature.com/articles/s41584-021-00709-9" target="_blank" rel="noopener noreferrer">Multisystem inflammatory syndrome in children and Kawasaki disease: a critical comparison (2021)</a> (2021)</li>
<li><a href="https://www.nature.com/articles/s41584-020-0426-0" target="_blank" rel="noopener noreferrer">Kawasaki disease: pathophysiology and insights from mouse models (2020)</a> (2020)</li>
<li><a href="https://www.jpeds.com/article/S0022-3476(20)30556-4/fulltext" target="_blank" rel="noopener noreferrer">Missed or delayed diagnosis of Kawasaki disease during the 2019 novel coronavirus disease (COVID-19) pandemic (2020)</a> (2019)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default KawasakiDisease;