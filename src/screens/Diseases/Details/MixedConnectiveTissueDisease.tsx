import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const MixedConnectiveTissueDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Mixed connective tissue disease";
  const image = "/img/diseases/mixed-connective-tissue-disease.png";
  const description = `MCTD develops as RNP (ribonucleoprotein) molecules are attacked by antibodies, inhibiting the production of messenger RNA. The body’s fibers that help to establish its framework and physical support (connective tissues) are also attacked.
Often referred to as an overlap disease, MCTD presents with signs and symptoms that can also look like several other conditions (including
lupus
,
scleroderma
, and
polymyositis
). It is a disease that presents different symptoms of different diseases over the course of several years but typically afflicts the hands early on.`;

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
            <p>Red/reddish-brown rash patches over the knuckles, increased fatigue/mild fever,
Raynaud’s
phenomenon (cold/numb fingers/toes), swelling of the fingers or hands, muscle and joint pain/swelling/deformities, organs (kidneys, heart, and lungs) can be afflicted later in the progression of the disease, chest pain, stomach inflammation, dyspnea (trouble with breathing), high erythrocyte sedimentation rate, and dry mouth/eyes.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Rheumatoid arthritis
,
Sjogren’s syndrome
,
systemic lupus erythematosus
,
scleroderma
, and
polymyositis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>While MCTD can develop in anyone,
females under the age of 50
are most commonly afflicted.</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>Presha’s Story: Being Okay with Not Being Okay
Claire’s Story: Gender Bias & The Long Road to Diagnosis
Rahel’s Story: MCTD, Raynaud’s, & Living with Gratitude</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://jcpspcr.pk/article-detail.php?page=psubacute-cutaneous-lupus-erythematosus-in-a-patient-with-mixed-connective-tissue-diseaseorp" target="_blank" rel="noopener noreferrer">Subacute cutaneous lupus erythematosus in a patient with mixed connective tissue disease</a> (2023)</li>
<li><a href="https://academic.oup.com/mr/article/31/1/29/6299524" target="_blank" rel="noopener noreferrer">2019 diagnostic criteria for mixed connective tissue disease (MCTD): From the Japan research committee of the minitry of health, labor, and welfare for systemic autoimmune diseases</a> (2019)</li>
<li><a href="https://www.hindawi.com/journals/ijr/2020/9692030/" target="_blank" rel="noopener noreferrer">Clinical and immunological profile of mixed connective tissue disease and a comparison of four diagnositic criteria</a> (2020)</li>
<li><a href="https://www.frontiersin.org/articles/10.3389/fimmu.2019.01880/full" target="_blank" rel="noopener noreferrer">Epigenome-wide comparative study reveals key differences between mixed connective tissue disease and related systemic autoimmune diseases</a> (2019)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MixedConnectiveTissueDisease;