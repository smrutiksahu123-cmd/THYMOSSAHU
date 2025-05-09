import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const LymeDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Lyme disease";
  const image = "/img/diseases/lyme-disease.png";
  const description = `A vector-borne (results from an infection transmitted to humans and other animals by blood-feeding arthropods such as mosquitoes, ticks, and fleas) disease characterized by four specific species of bacteria, including Borrelia burgdorferi, Borrelia mayonii, Borrelia afzelii, and Borrelia garinii. The most common way for the condition to be transmitted is via the bite of infected black-legged ticks (deer ticks).`;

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
            <p>Fever, chills, headache, fatigue, muscle and joint aches, swollen lymph nodes, erythema morgans rash, neck stiffness, facial palsy, arthritis, intermittent pain in tendons, muscles, joints, and bones, heart palpitations and irregular heartbeat, dizziness, shortness of breath, episodes of dizziness or shortness of breath, brain or spinal cord inflammation, nerve pain, numbness/tingling in the hands/feet, neurological issues, eye inflammation, and liver inflammation.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Lyme carditis, Bell’s palsy, meningitis, hepatitis, babesia, bartonella, rickettsia, ehrlichia and anaplasma.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Those who live near or spend time in grassy/heavily wooded areas
where ticks exist
are at higher risk of contracting Lyme disease, particularly if they have exposed skin. Ticks must be removed promptly (
within 36 hours
) to remove the likelihood that the bacteria will enter the bloodstream and cause illness.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.thelancet.com/journals/ebiom/article/PIIS2352-3964(23)00089-0/fulltext" target="_blank" rel="noopener noreferrer">Systematic comparisons between Lyme disease and post-treatment Lyme disease syndrome in the US with administrative claims data</a> (2023)</li>
<li><a href="https://academic.oup.com/cid/article/73/7/e2342/5911553" target="_blank" rel="noopener noreferrer">Metabolic response in patients with post-treatment lyme disease symptoms/syndrome</a> (2021)</li>
<li><a href="https://assets.cureus.com/uploads/review_article/pdf/73119/20211012-24363-ouqyy9.pdf" target="_blank" rel="noopener noreferrer">Post-treatment lyme disease syndrome: Need for diagnosis and treatment</a> (2021)</li>
<li><a href="https://www.mdpi.com/2079-6382/9/11/725" target="_blank" rel="noopener noreferrer">Efficacy of double-dose dapsone combination therapy in the treatment of chronic lyme disease/post-treatment lyme disease syndorme (PTLDS) and associated co-infections: A report of three cases and retrospective chart review</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LymeDisease;