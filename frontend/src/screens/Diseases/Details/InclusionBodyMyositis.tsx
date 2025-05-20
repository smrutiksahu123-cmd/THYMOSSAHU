import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const InclusionBodyMyositis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Inclusion body myositis";
  const image = "/img/diseases/inclusion-body-myositis.png";
  const description = `A type of inflammatory myopathy that develops in adulthood (typically after age 50). IBM occurs when the immune system turns against the muscles, damaging muscle tissue. This causes weakness, inflammation, and atrophy.`;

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
            <p>Increasing weakness in the legs, arms, fingers, and wrists, facial muscle weakness or problems with swallowing (dysphagia), muscle cramping, and pain.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Aspiration pneumonia, dysphagia, pernicious anemia,
dermatitis herpetiformis
,
Sjögren’s syndrome
,
psoriasis
, common variable immunodeficiency, HIV infection, cutaneous lupus, idiopathic thrombocytopenic purpura,
Hashimoto’s thyroiditis
, transverse myelitis,
dermatomyositis
, and malabsorption with gluten-sensitive enteropathy.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Sex and genetic factors are both thought to be risk factors for this disease.
Studies
have found that those with hypertension, hyperlipidemia, myocardial infarction, congestive heart failure, pneumonia, anemia, or diabetes mellitus are also at increased risk of developing IBM.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://actaneurocomms.biomedcentral.com/articles/10.1186/s40478-022-01389-6" target="_blank" rel="noopener noreferrer">Inclusion body myositis and associated diseases: an argument for shared immune pathologies</a> (2022)</li>
<li><a href="https://discovery.ucl.ac.uk/id/eprint/10145408/" target="_blank" rel="noopener noreferrer">Diagnostic and prognostic value of anti-cN1A antibodies in inclusion body myositis</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1002/ana.26412" target="_blank" rel="noopener noreferrer">Epidemiology, survival, and clinical characteristics of inclusion body myositis</a> (2022)</li>
<li><a href="https://n.neurology.org/content/98/13/e1374.abstract" target="_blank" rel="noopener noreferrer">Immunophenotyping of inclusion body myositis blood T and NK cells</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InclusionBodyMyositis;