import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Scleritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Scleritis";
  const image = "/img/diseases/scleritis.png";
  const description = `Inflammation of the sclera, or the white part of the eye. Frontal, or anterior, inflammation is more common than in the back, or posterior of the eye. Scleritis may be caused by eye trauma, fungus, parasites, specific medications, certain surgeries, or systemic infectious diseases such as tuberculosis or syphilis.`;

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
            <p>Eye tenderness, redness/swelling of the white part of the eye, blurred vision, tearing, sensitivity to light, jaw, face, or head pain, complete loss of vision.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Rheumatoid arthritis
,
juvenile idiopathic arthritis
,
connective tissue diseases
, eye infections, inflammatory bowel disease,
Sjogren’s syndrome
,
granulomatosis
,
scleroderma
,
sarcoidosis
,
Lyme disease
, Cogan’s syndrome.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>History of
systemic infections or diseases,
having certain
surgeries,
or taking certain
medications
may heighten your risk of developing scleritis. Females are affected slightly
more frequently
by scleritis than men. The
average age of development
is 45-60 years, and children are rarely affected.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.egms.de/static/en/journals/oc/2022-12/oc000188.shtml" target="_blank" rel="noopener noreferrer">A case of anterior scleritis in association with posterior scleritis- a diagnostic riddle</a> (2022)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/25158414211070879" target="_blank" rel="noopener noreferrer">Management of noninfectious scleritis</a> (2022)</li>
<li><a href="https://clinicaloptometry.scholasticahq.com/article/36633-posterior-scleritis-secondary-to-sarcoidosis" target="_blank" rel="noopener noreferrer">Posterior scleritis secondary to sarcoidosis</a> (2021)</li>
<li><a href="https://www.sciencepublishinggroup.com/journal/paperinfo?journalid=230&doi=10.11648/j.ijovs.20200502.15" target="_blank" rel="noopener noreferrer">Infectious Scleritis: Clinicomicrobiological review of infectious scleritis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Scleritis;