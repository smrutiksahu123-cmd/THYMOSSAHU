import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ChronicInflammatoryDemyelinatingPolyneuropathy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Chronic inflammatory demyelinating polyneuropathy";
  const image = "/img/diseases/chronic-inflammatory-demyelinating-polyneuropathy.png";
  const description = `Caused by the inflammation of the nerves and destruction of the myelin sheath (insulated covering) of the nerve fibers, CIPD may be closely related to or even a chronic form of
Guillain-Barré syndrome.`;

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
            <p>Tingling and numbness in the arms and legs, gradual weakening of muscles, loss of reflexes, loss of balance, fatigue, and double vision.
The variants of CIDP have slight differences in symptoms:
Multifocal variant
: asymmetric deficits which may involve individual different nerves
Pure sensory variants:
no muscle weakness is present, but symptoms of imbalance are present
Distal variant:
the sensory and motor deficits do not involve proximal arms and legs
Pure motor variant:
no symptoms of sensory abnormality</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Guillain-Barré syndrome
and
type 1 diabetes
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>CIDP generally affects
more males than females
. A
study
has also identified certain dietary habits that influence the risk of acquiring the condition.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35339172/" target="_blank" rel="noopener noreferrer">Chronic Inflammatory Demyelinating Polyneuropathy (CIDP): Current Therapies and Future Approaches</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35378684/" target="_blank" rel="noopener noreferrer">The Role of the Complement System in Chronic Inflammatory Demyelinating Polyneuropathy: Implications for Complement-Targeted Therapies</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37431071/" target="_blank" rel="noopener noreferrer">[Autoantibodies in Chronic Immune-Mediated Demyelinating Polyneuropathy]</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37395901/" target="_blank" rel="noopener noreferrer">Chronic inflammatory demyelinating polyneuropathy after SARS-CoV2 vaccination: update of the literature and patient characterization</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ChronicInflammatoryDemyelinatingPolyneuropathy;