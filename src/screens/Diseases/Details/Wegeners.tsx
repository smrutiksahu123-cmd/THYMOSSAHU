import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Wegeners: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Granulomatosis with polyangiitis / Wegener’s granulomatosis";
  const image = "/img/diseases/wegeners.png";
  const description = `GPA, formerly known as Wegener’s granulomatosis, is an autoimmune vasculitis disease that causes the blood vessels of your nose, sinuses, throat, lungs, and kidney to inflame, resulting in the slowing of blood flow to specific organs. This damages organs and vessels as small areas of inflammation (granulomas) are formed.`;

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
            <p>Pus-like drainage from the nose, nose stuffiness, sinus infections, nosebleeds, coughing, shortness of breath, fever, fatigue, joint pain, numbness in bodily extremities, weight loss, blood in urine, skin sores, bruising, rashes, eye redness/burning/pain, vision problems, ear inflammation, hearing problems, and m
alaise.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Kidney (renal) disease, p
olyarthralgia, arthritis, myositis, myalgia, conjunctivitis, corneal ulcerations,
scleritis
, episcleritis,
Raynaud’s phenomenon
,
Goodpasture’s syndrome
, g
angrene, peripheral neuropathy, mononeuritis multiplex, cranial neuritis, pericarditis, endocarditis, cardiomyopathy, microscopic polyangiitis,
Churg-Strauss syndrome
,
polyarteritis nodosa
, and lymphomatosus granulomatosis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>While GPA can affect people of any age, those most typically affected are between
40 and 65.
Genetic predisposition
is a commonly understood risk factor, but it is
rare that more than one member of the same family will be afflicted with the disorder.
Infections, environmental factors,
and
cigarette smoking
are also believed to be linked causes.
Adult males and females contract GPA at nearly the same rate,
but when diagnosed during childhood, girls have been found to be more frequently affected than boys
. Some studies also have shown
that males have a higher incidence of severe disease while females have more localized cases.
The disorder is underdiagnosed, so the actual numbers and groups of those affected are unknown but
Caucasians have been found to be impacted most often.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37485186/" target="_blank" rel="noopener noreferrer">Familial Association of Granulomatosis With Polyangiitis: A Case-Based Review of Literature</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36283646/" target="_blank" rel="noopener noreferrer">Eosinophilic granulomatosis with polyangiitis: A review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37331733/" target="_blank" rel="noopener noreferrer">Therapeutic Advances in Eosinophilic Granulomatosis with Polyangiitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36473987/" target="_blank" rel="noopener noreferrer">Updates of ocular involvement in granulomatosis with polyangiitis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Wegeners;