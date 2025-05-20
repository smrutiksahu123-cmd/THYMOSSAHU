import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PureRedCellAplasia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Pure red cell aplasia";
  const image = "/img/diseases/pure-red-cell-aplasia.png";
  const description = `The production of red blood cells declines due to bone marrow damage, which leads to anemia. This bone marrow disease can be acquired or inherited (present at birth). The two acquired forms are known as primary and secondary.  The primary form involves autoantibodies and other autoimmunity processes, whereas the secondary form arises with coexisting autoimmune disease and is not always antibody-mediated.`;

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
            <p>Dizziness, pale skin, shortness of breath, and fatigue.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Rheumatoid arthritis
, hepatitis, inflammatory bowel disease,
myasthenia gravis
,
SLE
,
autoimmune hemolytic anemia
, acquired hypogammaglobulinemia,
autoimmune polyglandular syndrome
, and thymoma.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Pre-existing autoimmune diseases
,
tumors i
n the thymus, and
viral infections
(including parvovirus B19).</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.ajtmh.org/view/journals/tpmd/106/6/article-p1624.xml" target="_blank" rel="noopener noreferrer">Case report: Pulmonary tuberculosis accompanied by pure red cell aplasia and autoimmune hemolytic anemia</a> (2022)</li>
<li><a href="https://jmedicalcasereports.biomedcentral.com/articles/10.1186/s13256-021-03141-5" target="_blank" rel="noopener noreferrer">Pure red cell aplasia secondary to rheumatoid arthritis: a case report</a> (2021)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/10.1002/ccr3.2642" target="_blank" rel="noopener noreferrer">Pure red cell aplasia and amegakaryocytic thrombocytopenia in thymoma: The uncharted territory</a> (2020)</li>
<li><a href="https://www.tandfonline.com/doi/full/10.1080/20009666.2020.1770019" target="_blank" rel="noopener noreferrer">Pure red cell aplasia and seronegative myasthenia gravis in association with thymoma</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PureRedCellAplasia;