import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const HenochSchonleinPurpura: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Henoch-Schonlein purpura";
  const image = "/img/diseases/henoch-schonlein-purpura.png";
  const description = `HSP, also known as IgA vasculitis, is characterized by inflammation of the small blood vessels located in the skin, joints, intestines, and kidneys, sometimes accompanied by bleeding. Adults are more severely affected than children. HSP typically clears up without treatment, but if it progresses to affecting the kidneys, medical help may be necessary.`;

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
            <p>A purplish rash on the lower legs/buttocks, stomach pain, joint pain, nausea, vomiting, bloody stool, foamy urine and/or bloody urine, h
eadache, fever, loss of appetite, cramping, painful menstruation, hives, and diarrhea.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Rubella, arthritis, intussusception (part of the intestine slides into an adjacent part of the intestine), and kidney damage/failure.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Those between the ages of
4 and 6
are most commonly affected.
Males
tend to be more commonly affected by HSP than females.
African American children
are less commonly affected by the condition than white or Asian children.
Environmental triggers
include colds, chickenpox, strep throat, measles, and hepatitis. Many recorded cases of HSP have followed
upper respiratory infections
. Other
triggers
include certain medications, food, insect bites, and cold weather.</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>Claire’s Story: Gender Bias & The Long Road to Diagnosis</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36675626/" target="_blank" rel="noopener noreferrer">Viral Infections May Be Associated with Henoch-Schönlein Purpura</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36263029/" target="_blank" rel="noopener noreferrer">IgA vasculitis update: Epidemiology, pathogenesis, and biomarkers</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37500944/" target="_blank" rel="noopener noreferrer">Henoch-schonlein purpura following exposure to SARS-CoV2 vaccine or infection: a systematic review and a case report</a> (2023)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9023217/" target="_blank" rel="noopener noreferrer">Gut Microbiota Variations between Henoch-Schonlein Purpura and Henoch-Schonlein Purpura Nephritis</a> (2022)</li>
<li><a href="https://bmcpediatr.biomedcentral.com/articles/10.1186/s12887-022-03262-w" target="_blank" rel="noopener noreferrer">Increased circulating innate lymphoid cell (ILC)1 and decreased circulating ILC3 are involved in the pathogenesis of Henoch-Schonlein purpura</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HenochSchonleinPurpura;