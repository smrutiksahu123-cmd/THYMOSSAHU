import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ParoxysmalNocturnalHemoglobinuria: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Paroxysmal nocturnal hemoglobinuria";
  const image = "/img/diseases/paroxysmal-nocturnal-hemoglobinuria.png";
  const description = `PNH is a rare disease in which the body’s red blood cells are prematurely destroyed. PNH is an acquired, not inherited, hematopoietic stem cell disorder, caused by mutation of the PIGA gene which causes defective blood cells to multiply. This abundance of defective cells interferes with the functioning of normal cells, and leads to their destruction.`;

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
            <p>Darker urine, erectile dysfunction/male impotence, severe bone marrow dysfunction, blood clots, acute and chronic renal (kidney) disease, rapid heart beat, chest pains, difficulty breathing when exercising, difficulty swallowing (dysphagia), painful abdominal contractions, esophageal spasms, fatigue, and headaches.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hemoglobinuria, thromboses, thrombocytopenia, bone marrow dysfunction, pancytopenia, leukemia (rarely), Budd-Chiari syndrome, refractory anemia,
aplastic anemia
, and myelodysplastic syndrome.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females
are believed to be affected at slightly higher rates. While the disease can impact someone of any age, the median age is
30-40.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/imr.13137" target="_blank" rel="noopener noreferrer">The complement alternative pathway in paroxysmal nocturnal hemoglobinuria: From a pathogenic mechanism to a therapeutic target</a> (2023)</li>
<li><a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2029073" target="_blank" rel="noopener noreferrer">Pegcetacoplan versus eculizuman in paroxysmal nocturnal hemoglobinuria</a> (2021)</li>
<li><a href="https://journals.sagepub.com/doi/full/10.1177/20406207221114673" target="_blank" rel="noopener noreferrer">Safety and efficacy of pegcetacoplan in paroxysmal nocturnal hemoglobinuria</a> (2022)</li>
<li><a href="https://ashpublications.org/blood/article/135/12/912/440744/The-complement-C5-inhibitor-crovalimab-in" target="_blank" rel="noopener noreferrer">The complement C5 inhibitor crovalimab in paroxysmal nocturnal hemoglobinuria</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ParoxysmalNocturnalHemoglobinuria;