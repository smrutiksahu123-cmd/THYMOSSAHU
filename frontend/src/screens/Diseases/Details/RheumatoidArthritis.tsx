import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const RheumatoidArthritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Rheumatoid arthritis";
  const image = "/img/diseases/rheumatoid-arthritis.png";
  const description = `In RA, the most common chronic inflammatory joint disease, autoantibodies attack the joints and cause joint destruction.`;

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
            <p>Pain, stiffness, and swelling of the joints, weight loss, fever, fatigue, and weakness.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hypertension, chronic obstructive pulmonary disease, diabetes, hypothyroidism, malignancies,
systemic lupus erythematosus
,
psoriatic arthritis
,
Sjogren’s syndrome
,
alopecia areata
,
antiphospholipid syndrome
,
autoimmune hepatitis
,
autoimmune inner ear disease
,
ankylosing spondylitis
, and osteoporosis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>RA is highest among older adults and it is
3 times more likely
to occur in females than males. There is a
greater prevalence of RA in certain Native American populations
.
Obesity
and
smoking cigarettes
are additional risk factors.
Researchers have identified an association
with genes known as HLA (human leukocyte antigen) with the disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.frontiersin.org/articles/10.3389/fmed.2022.1052618/full" target="_blank" rel="noopener noreferrer">Editorial: Risk factors for rheumatoid arthritis and pre-rheumatoid arthritis</a> (2022)</li>
<li><a href="https://arthritis-research.biomedcentral.com/articles/10.1186/s13075-022-02727-8" target="_blank" rel="noopener noreferrer">Role of S100 protein family in rheumatoid arthritis</a> (2022)</li>
<li><a href="https://www.frontiersin.org/articles/10.3389/fimmu.2021.673916/full" target="_blank" rel="noopener noreferrer">Mitochondria as key players in the pathogenesis and treatment of rheumatoid arthritis</a> (2021)</li>
<li><a href="https://bmcrheumatol.biomedcentral.com/articles/10.1186/s41927-020-00134-7" target="_blank" rel="noopener noreferrer">Vitamin D and early rheumatoid arthritis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RheumatoidArthritis;