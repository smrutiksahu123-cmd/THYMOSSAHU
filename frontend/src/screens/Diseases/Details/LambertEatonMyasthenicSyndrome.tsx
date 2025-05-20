import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const LambertEatonMyasthenicSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Lambert-Eaton myasthenic syndrome";
  const image = "/img/diseases/lambert-eaton-myasthenic-syndrome.png";
  const description = `Occurs when the immune system attacks the areas where the nerves and muscles of the body connect (neuromuscular junctions). As a result, patients experience muscular weakness.`;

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
            <p>Muscle weakness and fatigue, dry mouth, dry eyes, constipation, erectile dysfunction, decreased sweating, diminished tendon reflexes, significant weight loss, eyelid drooping, trouble speaking and swallowing, and tingling sensations in the hands and feet. Symptoms usually have a gradual onset, but progress more quickly if LEMS is associated with cancer.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>About
60%
of LEMS cases are associated with having small cell lung cancer. Other malignancies such as
prostate cancer and thymoma
have also been associated with the LEMS.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>SCLC-LEMS:
being male
,
cigarette smoking.
NT-LEMS:
genetic associations with human leukocyte antigens
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.tandfonline.com/doi/abs/10.1080/1120009X.2022.2073162" target="_blank" rel="noopener noreferrer">Lambert-Eaton myasthenic syndrome (LEMS) in a patient with lung cancer under treatment with pembrolizumab: a case study</a> (2023)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9445827/" target="_blank" rel="noopener noreferrer">Nationwide survey of Lambert-Eaton myasthenic syndrome in Japan</a> (2022)</li>
<li><a href="https://www.jns-journal.com/article/S0022-510X(20)30139-8/fulltext" target="_blank" rel="noopener noreferrer">Guidance for the management of myasthenia gravis (MG) and Lambert-Eaton myasthenic syndrome (LEMS) during the COVID-19 pandemic</a> (2020)</li>
<li><a href="https://journals.sagepub.com/doi/full/10.1177/1060028019864574" target="_blank" rel="noopener noreferrer">Amifampridine for the management of Lambert-Eaton myasthenic syndrome: A new take on an old drug</a> (2019)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LambertEatonMyasthenicSyndrome;