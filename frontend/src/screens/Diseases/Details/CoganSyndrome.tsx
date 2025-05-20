import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const CoganSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Cogan’s syndrome";
  const image = "/img/diseases/cogan-syndrome.png";
  const description = `CS occurs when the immune system attacks the tissues and blood vessels of the eyes and ears.`;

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
            <p>Eye pain or irritation, loss of vision or hearing, excessive tear production, light sensitivity, vertigo, joint or muscle pain, tinnitus, blood vessel inflammation, fevers, muscle cramping, headaches, diarrhea, heart murmur, and stomach pain. Typically the disease progresses from just affecting the eyes or the inner ears to affecting both.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Vertigo, tinnitus, myalgia, non-specific skin rashes, urticarial vasculitis, palpable purpura, pyoderma gangrenosum,
autoimmune inner ear disease
,
scleritis
, inflammatory bowel disease, thrombocytopenic purpura, HLA-B27-positive spondyloarthritis, and
sarcoidosis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Studies
have found that Cogan’s syndrome typically affects younger, white adults. In addition, research indicates that around 50% of cases are preceded by infections of the upper respiratory tract.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35488414/" target="_blank" rel="noopener noreferrer">Acute Limb Ischemia in Cogan Syndrome</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35326263/" target="_blank" rel="noopener noreferrer">Autoimmune Vestibulopathy-A Case Series</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37479606/" target="_blank" rel="noopener noreferrer">Speech reception after cochlear implantation for Cogan’s syndrome: Case series following CARE guidelines</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37291629/" target="_blank" rel="noopener noreferrer">Paediatric Cogan´s syndrome – review of literature, case report and practical approach to diagnosis and management</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CoganSyndrome;