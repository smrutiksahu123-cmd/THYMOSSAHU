import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ColdAgglutininDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Cold agglutinin disease";
  const image = "/img/diseases/cold-agglutinin-disease.png";
  const description = `A subtype of anemia in which abnormal bone marrow cells (called cold agglutinins) activate an immune system mechanism called the complement pathway, resulting in the destruction of red blood cells as they are attacked by antibodies. There are two forms of the condition: primary, when the cause is unknown, and secondary when there is a known disease or illness associated with the condition’s onset.`;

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
            <p>Fatigue, weakness, pallor, dizziness, palpitations, shortness of breath, darker urine, sweating, coldness of the fingers and/or toes, swollen lymph nodes, and painful bluish/reddish discoloration of the skin (fingers, ankles, wrists).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Jaundice, dyspnea (difficult or labored breathing), acrocyanosis (bluish discoloration of the extremities),
Raynaud’s
, hemolysis, mycoplasma infection, mumps, cytomegalovirus, non-Hodgkin’s lymphoma, chronic lymphocytic leukemia, monoclonal gammopathy of unknown significance, infectious mononucleosis (Epstein Barr Virus),
systemic lupus erythematosus
,
rheumatoid arthritis
, and heart arrhythmias.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>The age group most commonly affected by CAD is between
41 and 83.
Having certain
infectious diseases
,
immunoproliferative diseases,
or
connective tissue diseases
is a risk factor.
Females
experience CAD twice as often as males do and those who live in
colder climates
tend to be diagnosed with it more often.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37459203/" target="_blank" rel="noopener noreferrer">Long-term sutimlimab improves quality of life for patients with cold agglutinin disease: CARDINAL 2-year follow-up</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37253147/" target="_blank" rel="noopener noreferrer">The Histopathology of Cold Agglutinin Disease-Associated B-Cell Lymphoproliferative Disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36520848/" target="_blank" rel="noopener noreferrer">Medically-attended anxiety and depression is increased among newly diagnosed patients with cold agglutinin disease: Analysis of an integrated claim-clinical cohort in the United States</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37128907/" target="_blank" rel="noopener noreferrer">Monoclonal antibodies for treatment of cold agglutinin disease</a> (2023)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9541684/" target="_blank" rel="noopener noreferrer">Mortality in cold agglutinin disease shows seasonal pattern</a> (2022)</li>
<li><a href="https://www.acpjournals.org/doi/10.7326/aimcc.2022.0909?utm_source=cmpnr&utm_campaign=aimcc_20230801&utm_content=1&cmp=1&utm_medium=email" target="_blank" rel="noopener noreferrer">Cold Agglutinin Disease–Associated Transient Ischemic Attack, Non-ST Elevation Myocardial Infarction, and Skin Necrosis: A Case Report</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ColdAgglutininDisease;