import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PalmoplantarPustulosis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Palmoplantar pustulosis";
  const image = "/img/diseases/palmoplantar-pustulosis.png";
  const description = `A rare, recurrent inflammatory disease typically associated with psoriasis, characterized by painful or burning pustules (small bumps on the skin that contain fluid or pus) on the palms of the hands and soles of the feet.`;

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
            <p>Pustules on the palms and/or the feet, patches of thick, red, scaly skin, itching, pain, and feelings of burning in the hands and/or feet.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Plaque psoriasis,
psoriatic arthritis
, SAPHO (synovitis, acne, pustulosis, hyperostosis, osteitis),
celiac disease
, thyroid disease,
type 1 diabetes
, and streptococcal tonsillitis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females
aged
40-58
, cigarette
smoking
,
bacterial infections
such as acute or chronic tonsillitis, dental infection, or chronic sinusitis,
contact allergies
,
certain medications
,
family history
of PPP, or
psoriasis
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://journals.sagepub.com/doi/10.1177/2050313X211034926" target="_blank" rel="noopener noreferrer">Apremilast monotherapy for palmoplantar pustulosis: Report of three cases</a> (2021)</li>
<li><a href="https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD011628.pub2/full" target="_blank" rel="noopener noreferrer">Interventions for chronic palmoplantar pustulosis</a> (2020)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/10.1111/dth.13230" target="_blank" rel="noopener noreferrer">Refractory palmoplantar pustulosis successfully treated with apremilast</a> (2020)</li>
<li><a href="https://escholarship.org/uc/item/5jx2q4r1" target="_blank" rel="noopener noreferrer">Palmoplantar pustulosis: A case report</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PalmoplantarPustulosis;