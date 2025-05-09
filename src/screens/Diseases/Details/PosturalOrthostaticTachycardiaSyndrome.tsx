import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PosturalOrthostaticTachycardiaSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Postural orthostatic tachycardia syndrome";
  const image = "/img/diseases/postural-orthostatic-tachycardia-syndrome.png";
  const description = `Related to blood volume, the primary indicator of POTS is orthostatic intolerance, which is when too little blood returns to the heart when moving from a lying down to a standing up position.`;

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
            <p>Dizziness/lightheadedness, fainting, high or low blood pressure, chest pain, abdominal pain, brain fog (trouble concentrating and cognitive dysfunction), headaches, insomnia, heart palpitations, fatigue, excessive sweating, and nausea.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Lyme disease
,
systemic lupus erythematosus
,
Sjogren’s syndrome
,
scleroderma
, complex regional pain syndrome,
sarcoidosis
,
antiphospholipid syndrome
,
autoimmune autonomic ganglionopathy
,
multiple sclerosis
,
type 1 diabetes
, and Ehlers-Danlos syndrome.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>POTS is most common among
females between the ages of 15 and 45 years old
. Specific
gene polymorphisms
have also been reported to be associated with the syndrome.
Viral illnesses,
infections, pregnancy, and trauma
are other risk factors.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.frontiersin.org/articles/10.3389/fcvm.2022.860198/full" target="_blank" rel="noopener noreferrer">Long COVID-19 and postural orthostatic tachycardia syndrome- is dysautonomia to be blamed?</a> (2022)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S1547527122021853" target="_blank" rel="noopener noreferrer">Postural orthostatic tachycardia syndrome as a sequela of COVID-19</a> (2022)</li>
<li><a href="https://link.springer.com/article/10.1007/s12026-021-09185-5?fbclid=IwAR054Og-JQV1WLtLUiM3tt1dGDzg41UhSy6yMd5ht_AQjXjm9eL6vKQoeq8" target="_blank" rel="noopener noreferrer">Postural orthostatic tachycardia syndrome (POTS) and other autoimmune disorders after COVID-19 infection: a case series of 20 patients</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S1566070221000588" target="_blank" rel="noopener noreferrer">Postural orthostatic tachycardia syndrome (POTS): State of the science and clinical care from a 2019 National Institutes of Health Expert Consensus Meeting</a> (2019)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PosturalOrthostaticTachycardiaSyndrome;