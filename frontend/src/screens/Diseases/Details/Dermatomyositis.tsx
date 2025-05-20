import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Dermatomyositis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Dermatomyositis";
  const image = "/img/diseases/dermatomyositis.png";
  const description = `Degenerative changes of the muscles and skin, caused by an inappropriate autoimmune reaction that leads to obstructive inflammatory changes of blood vessels within muscle, connective tissues of the skin, and other tissues.`;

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
            <p>Muscle weakness, stiffness and soreness, difficulties in swallowing (dysphagia) and articulating speech (dysphonia), reddish-purple rash (heliotrope) present in eyelids, on forehead, cheeks, and bridge of the nose, scaly regions of skin, a “dusky” rash which is itchy, fatigue, and weight loss.
Symptoms specific to each of the three types of the DM:
adult dermatomyositis
: low-grade fever, lung inflammation, and sensitivity to light
sine myositis
: skin abnormalities may occur without associated muscle abnormalities
juvenile dermatomyositis (JDMS)
: Similar symptoms to the adult form but with a more sudden onset. Abnormal accumulations of calcium deposits in muscle and skin tissues and GI tract involvement are more common here.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Malignancies (in adult form),
SLE
,
rheumatoid arthritis
,
Sjorgren’s syndrome
, cardiovascular disease,
scleroderma
, and interstitial lung disease.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Like many other autoimmune conditions, DM affects more females, with a
2:1 ratio
of females to males affected.
Viral infections
such as Epstein-Barr and coxsackievirus may also cause the condition.
Environmental factors
such as exposure to smoking, UV radiation, and air pollution have also been associated with DM, and
maternal exposure to these factors increases the risk for juvenile dermatomyositis
. Lastly,
studies
have pointed to collagen dermal implants resulting in cases of DM.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.sciencedirect.com/science/article/abs/pii/S1568997223001982?via%3Dihub" target="_blank" rel="noopener noreferrer">Clinical features of dermatomyositis patients with anti-TIF1 antibodies: A case based comprehensive review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35942671/" target="_blank" rel="noopener noreferrer">Update on dermatomyositis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36542793/" target="_blank" rel="noopener noreferrer">[Anti-MDA5 dermatomyositis. Literature review]</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37329941/" target="_blank" rel="noopener noreferrer">Polymyositis and dermatomyositis biomarkers</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37348186/" target="_blank" rel="noopener noreferrer">Risk factors for mortality in patients with anti-MDA5 antibody-positive dermatomyositis: A meta-analysis and systematic review</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Dermatomyositis;