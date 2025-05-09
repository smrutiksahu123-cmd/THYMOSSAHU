import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const GuillainBarreSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Guillain-Barrè syndrome";
  const image = "/img/diseases/guillain-barre-syndrome.png";
  const description = `GBS occurs when the immune system attacks part of the nerves in the peripheral nervous system. Though the condition can range from mild to severe, most people who develop GBS recover within 6 months to 2 years after the disease reaches its most severe state.
There are several forms of GBS including:
Acute Inflammatory Demyelinating Polyradiculoneuropathy (AIDP)
Miller Fisher syndrome (MFS)
Acute motor axonal neuropathy (AMAN)
Acute motor-sensory axonal neuropathy (AMSAN)
AIDP is the most common form of GBS and it predominantly affects the myelin (the substance which covers and protects nerves). MFS is a less severe variant of GBS affecting the eye muscles and tendon reflexes. AMAN affects the axons of the nerves going to the muscles, while AMSAN affects the axons of both the motor and sensory nerves.`;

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
            <p>Numbness, tingling, weakness, and paralysis of the legs, arms, face, or breathing muscles, poor balance, double vision, and blurred vision.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>At this point, researchers have yet to discover other conditions that coexist consistently with GBS, but this is a field of study that needs more attention.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>The most common risk factor for GBS is
infection from the Campylobacter jejuni bacteria
. Along with this bacterial infection, other infectious diseases such as
Zika virus, Epstein-Barr virus, HIV, and Hepatitis (A,B,C,E)
have been found to precede GBS. GBS also
occurs more frequently in males and its incidence increases with age
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34967005/" target="_blank" rel="noopener noreferrer">Guillain-Barre syndrome following COVID-19 vaccines: A scoping review</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35256276/" target="_blank" rel="noopener noreferrer">Guillain-Barré syndrome: expanding the concept ofmolecular mimicry</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37249286/" target="_blank" rel="noopener noreferrer">COVID-19 as a trigger of Guillain-Barré syndrome: A review of the molecular mechanism</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36366822/" target="_blank" rel="noopener noreferrer">Decreased Incidence of Guillain-Barré Syndrome during the COVID-19 Pandemic: A Retrospective Population-Based Study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36634383/" target="_blank" rel="noopener noreferrer">Dysautonomia and related outcomes in Guillain-Barre syndrome</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36906822/" target="_blank" rel="noopener noreferrer">Increased risk of depression after Guillain-Barré syndrome</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GuillainBarreSyndrome;