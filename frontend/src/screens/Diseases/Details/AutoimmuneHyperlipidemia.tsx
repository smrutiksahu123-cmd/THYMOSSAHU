import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneHyperlipidemia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune hyperlipidemia";
  const image = "/img/diseases/autoimmune-hyperlipidemia.png";
  const description = `Characterized by major hypertriglyceridemia, an abnormally high level of fat in the blood, due to autoantibodies preventing a specific type of protein (chylomicrons) in the plasma from properly circulating and transporting dietary lipids throughout the body.`;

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
            <p>At this time, more research is necessary. It remains unclear how much overlap there is between the autoimmune and genetic forms of the condition, the latter of which has been linked to symptoms of heart issues.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Idiopathic thrombocytopenic purpura
and
Graves’ disease
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Researchers have yet to discover risk factors for autoimmune hyperlipidemia. This is a field of study that needs more investigation.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/29784574/" target="_blank" rel="noopener noreferrer">Highly efficacious, long-term, triglyceride lowering with rituximab therapy in a patient with autoimmune hypertriglyceridemia</a> (2018)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36123759/" target="_blank" rel="noopener noreferrer">Anti-lipoprotein lipase antibody-associated autoimmune hypertriglyceridaemia in a patient with systemic lupus erythematosus</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/32463576/" target="_blank" rel="noopener noreferrer">Acquired marked hypertriglyceridemia with anti‐GPIHBP1 antibodies</a> (2020)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34764129/" target="_blank" rel="noopener noreferrer">Severe acquired hypertriglyceridemia following COVID-19</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneHyperlipidemia;