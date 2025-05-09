import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ParaneoplasticPemphigus: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Paraneoplastic pemphigus";
  const image = "/img/diseases/paraneoplastic-pemphigus.png";
  const description = `The least common but most severe form of pemphigus disease resulting in painful blisters on the mouth, lips, skin, and esophagus. Typically associated with cancer.`;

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
            <p>Oral blisters, skin lesions, itchiness, as well as respiratory and/or gastrointestinal issues.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>B-cell lymphoma, chronic lymphocytic leukemia, Castleman’s disease, Waldenstrom’s macroglobulinemia, thymoma, and
myasthenia gravis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Age between
45 and 70
years.
Children with Castleman’s disease
, a disease caused by enlarged lymph nodes, are commonly affected by this condition. At this time, there are
no known correlations
between the disease’s incidence and any sex, race, or place of origin.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://onlinelibrary.wiley.com/doi/abs/10.1111/pde.15138?casa_token=ioJB-nS25VQAAAAA:jjoCPzz_vMOWZyRhcUGLk52m2TchU0Knakk_M4sBluByma4EC9eCQf0QciwOSdW9PI3cPdf4K0psDQnX" target="_blank" rel="noopener noreferrer">Paraneoplastic pemphigus associated with Castleman disease: A muilticenter case series</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/jdv.18557" target="_blank" rel="noopener noreferrer">Paraneoplastic pemphigus: A detailed case series from Netherlands revealing atypical cases</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/crj.13465" target="_blank" rel="noopener noreferrer">Clinical and pathological features of bronchiolitis obliterans requiring lung transplantation in paraneoplastic pemphigus associated with Castleman disease</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/abs/10.1111/cup.14004?casa_token=BWdW76FHB7UAAAAA:uWp4gkwFz1FqjYIxTz7d1tZJ5eW7bL3uulQ2-Py8S96yGKx9cFkB3DJsJhtqS5Bo_mcsr1kYDqlkPvQR" target="_blank" rel="noopener noreferrer">Paraneoplastic pemphigus: Revised diagnostic criteria based on literature analysis</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ParaneoplasticPemphigus;