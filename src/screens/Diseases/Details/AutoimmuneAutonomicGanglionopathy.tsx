import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneAutonomicGanglionopathy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune autonomic ganglionopathy";
  const image = "/img/diseases/autoimmune-autonomic-ganglionopathy.png";
  const description = `Caused by the immune system’s attack on the autonomic nervous system, which regulates non-voluntary bodily functions such as heartbeat, AAG can either be classified as being associated with high levels of g-AchR antibodies (seropositive) or as having no detectable levels of the antibodies (seronegative).`;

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
            <p>Constipation, urinary retention, fainting, fixated and dilated pupils, dry mouth and eyes, absence of sweating, abdominal pain and vomiting, sexual dysfunction, and very low blood pressure upon standing (severe neurogenic orthostatic hypotension, also known as postural orthostatic tachycardia syndrome (POTS).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Sjogren’s syndrome
,
systemic lupus erythematosus
,
rheumatoid arthritis
, and
mixed connective tissue diseases
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>AAG is most likely to occur between
50-70
years of age, and while it affects both sexes, it is
more prevalent in females
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34728435/" target="_blank" rel="noopener noreferrer">Autoimmune autonomic ganglionopathy: Ganglionic acetylcholine receptor autoantibodies</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36939931/" target="_blank" rel="noopener noreferrer">Dysautonomia associated with immune checkpoint inhibitors</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37431072/" target="_blank" rel="noopener noreferrer">[Autoimmune Autonomic Ganglionopathy: Solving the 10 Assignments]</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/32715927/" target="_blank" rel="noopener noreferrer">Autoimmune gastrointestinal dysmotility: the interface between clinical immunology and neurogastroenterology</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneAutonomicGanglionopathy;