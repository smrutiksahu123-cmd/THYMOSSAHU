import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const UndifferentiatedConnectiveTissueDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Undifferentiated connective tissue disease";
  const image = "/img/diseases/undifferentiated-connective-tissue-disease.png";
  const description = `When the symptoms and lab test results of a systemic connective tissue disease are present but do not meet enough characteristics for a specific diagnosis (such as
rheumatoid arthritis
or
lupus
).`;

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
            <p>Joint pain, rashes, dry eyes/mouth, fever, sun sensitivity, hair loss (alopecia),
Raynaud’s phenomenon
, muscle weakness, fatigue, blood clots, anemia, and lung and heart inflammation that causes chest pains.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Thyroid diseases, endothelial dysfunction, anxiety, and pulmonary fibrosis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females
are more likely to develop UCTD than men. Furthermore,
studies
have found that individuals with low levels of vitamin D are more susceptible to developing UCTD than those with sufficient levels. Finally, the disease has been seen more among those between the
ages of 30 and 50
than in other age groups.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.frontiersin.org/articles/10.3389/fphar.2022.820760/full" target="_blank" rel="noopener noreferrer">Undifferentiated connective tissue disease in pregnancy: a topic yet to be explored</a> (2022)</li>
<li><a href="https://journals.lww.com/jclinrheum/Abstract/2022/03000/The_Psychosocial_Impact_of_Undifferentiated.14.aspx" target="_blank" rel="noopener noreferrer">The psychosocial impact of undifferentiated connective tissue disease on patient health and well-being</a> (2022)</li>
<li><a href="https://acrjournals.onlinelibrary.wiley.com/doi/10.1002/acr.24644" target="_blank" rel="noopener noreferrer">Pregnancy outcomes in undifferentiated connective tissue disease compares to systemic lupus erythematosus: A single academic center’s experience</a> (2021)</li>
<li><a href="https://link.springer.com/article/10.1007/s00011-020-01337-x" target="_blank" rel="noopener noreferrer">Vitamin D and connective tissue diseases</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default UndifferentiatedConnectiveTissueDisease;