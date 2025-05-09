import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneHemolyticAnemia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune hemolytic anemia";
  const image = "/img/diseases/autoimmune-hemolytic-anemia.png";
  const description = `Autoantibodies attack red blood cells at a faster rate than they can be replaced, leading to dangerously low red blood cell levels.`;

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
            <p>Paleness, fatigue, shortness of breath, rapid heartbeat, chills, dark urine, and backache.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
and chronic lymphocytic leukemia. When AIHA coexists with idiopathic thrombocytopenic purpura, it is called
Evans syndrome
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>AIHA is
twice as common in females
as males, and the risk
increases with age
. AIHA can also occur after the use of
certain drugs
such as penicillin or following a
bone marrow stem cell transplant
.
Viral infections
such as Epstein-Barre and hepatitis have also caused AIHA.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36208056/" target="_blank" rel="noopener noreferrer">Development and exacerbation of autoimmune hemolytic anemia following COVID-19 vaccination: A systematic review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36182620/" target="_blank" rel="noopener noreferrer">New Therapies for the Treatment of Warm Autoimmune Hemolytic Anemia</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36362944/" target="_blank" rel="noopener noreferrer">Autoimmune Hemolytic Anemia in Inflammatory Bowel Disease-Report of a Case and Review of the Literature</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37497837/" target="_blank" rel="noopener noreferrer">Genome-wide DNA methylation profiles analysis in primary warm autoimmune hemolytic anemia patients</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneHemolyticAnemia;