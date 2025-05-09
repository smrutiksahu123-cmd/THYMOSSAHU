import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const EvansSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Evans syndrome";
  const image = "/img/diseases/evans-syndrome.png";
  const description = `When autoantibodies attack healthy red blood cells, platelets, and neutrophils (white blood cells), depleting the levels of blood cells necessary for normal functioning. Specifically, this targeting results in the development of
autoimmune hemolytic anemia (AIHA)
, idiopathic thrombocytopenic purpura (ITRP), and (less commonly) neutropenia.`;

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
            <p>A
nemia
, fatigue, pallor, lightheadedness, shortness of breath, darker urine, rapid heartbeat, jaundice, petechiae (pinpoint, round spots that appear on the skin as a result of bleeding), larger areas of bruising, rashes with purple spotting (purpura), increased susceptibility to recurrent infections, fevers, malaise, ulcers on the mouth’s mucous membranes, and enlargement of the lymph nodes, spleen, and liver.
If untreated, sepsis, hemorrhaging episodes, and significant cardiovascular problems can also arise.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Autoimmune hemolytic anemia
, idiopathic thrombocytopenic purpura, and neutropenia, e
cchymosis,
autoimmune lymphoproliferative syndrome (ALPS)
,
lupus
,
antiphospholipid syndrome
,
Sjogren’s syndrome
, common variable immunodeficiency, IgA deficiency, certain lymphomas, and chronic lymphocytic leukemia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Some
studies
suggest that Evans syndrome is more frequently seen in children, though it can arise at any age.
Infections, cancerous growths, autoimmune conditions, certain vaccinations, drugs
, or, rarely, a sibling with Evans syndrome when both have
congenital heart defects
and other inherited disorders.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34896007/" target="_blank" rel="noopener noreferrer">COVID-19-associated Evans syndrome: A case report and review of the literature</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35256332/" target="_blank" rel="noopener noreferrer">Pediatric Evans Syndrome: A 20-year experience from a tertiary center in Brazil</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34424963/" target="_blank" rel="noopener noreferrer">T-follicular helper cell expansion and chronic T-cell activation are characteristic immune anomalies in Evans syndrome</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35655776/" target="_blank" rel="noopener noreferrer">Underlying Inborn Errors of Immunity in Patients With Evans Syndrome and Multilineage Cytopenias: A Single-Centre Analysis</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EvansSyndrome;