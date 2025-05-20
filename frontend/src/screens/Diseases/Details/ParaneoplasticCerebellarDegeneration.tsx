import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ParaneoplasticCerebellarDegeneration: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Paraneoplastic cerebellar degeneration";
  const image = "/img/diseases/paraneoplastic-cerebellar-degeneration.png";
  const description = `An inflammatory autoimmune process that occurs due to the destruction of cells in the cerebellum, the part of the brain which coordinates muscular activity.  PCD is considered one of a more general classification of diseases known as paraneoplastic neurologic syndromes.`;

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
            <p>Loss of fine motor coordination, difficulty walking or swallowing, slurred speech, memory loss, vision problems, vertigo, sensory loss in limbs, dementia, seizures, memory loss, and loss of muscle tone.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Most cases of PCD are caused by malignancies originating in the breast, ovaries, lungs, or lymphatic system, Hodgkin’s lymphoma, and
Lambert-Eaton myasthenic syndrome
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>More common in
females
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.mdpi.com/2076-3425/11/11/1414" target="_blank" rel="noopener noreferrer">Update on paraneoplastic cerebellar degeneration</a> (2021)</li>
<li><a href="https://nn.neurology.org/content/8/2/e963.abstract" target="_blank" rel="noopener noreferrer">Paraneoplastic cerebellar degeneration: The importance of including CDR2L as a diagnostic marker</a> (2021)</li>
<li><a href="https://www.frontiersin.org/articles/10.3389/fimmu.2020.00991/full" target="_blank" rel="noopener noreferrer">Immunological bases of paraneoplastic cerebellar degeneration and therapeutic implications</a> (2020)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1002/acn3.51212" target="_blank" rel="noopener noreferrer">Localization of CDR2L and CDR2 in paraneoplastic cerebellar degeneration</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ParaneoplasticCerebellarDegeneration;