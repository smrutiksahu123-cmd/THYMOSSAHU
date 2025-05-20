import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const LichenSclerosus: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Lichen sclerosus";
  const image = "/img/diseases/lichen-sclerosus.png";
  const description = `A recurrent uncommon condition characterized by patches of white skin that appear thinner than usual, particularly around the genitals and anus. Sometimes, the condition does not warrant additional treatment, but extended care is often needed to manage symptoms.
While the exact cause of this condition is unknown, some believe that a dysfunctional autoimmune system or a hormonal imbalance may be relevant factors in its development. Both male and female adults and children can be affected; for children, the signs and symptoms may improve once they reach puberty. The condition is not contagious and cannot be spread through sexual intercourse despite typically affecting the genitals.`;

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
            <p>People with this condition may experience redness, severe itching, discomfort/pain, smooth white skin patches, blotchy, wrinkled skin patches, tearing/bleeding, painful sex, and severe bleeding, blisters, or ulcerated sores. They may also experience no symptoms.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Squamous cell carcinoma of the affected area, lichen simplex,
psoriasis
, erosive lichen planus,
vitiligo
, morphea, thyroid disease, pernicious anemia, and
alopecia areata
.</p>
        </section>

<section className="disease-section" key="Risk Factors">
            <h2>Risk Factors</h2>
            <p>The incidence of lichen sclerosus tends to be higher in
females
, particularly after menopause, even though anyone can develop the condition. It has also been known to affect the foreskin in
uncircumcised
males. Specific areas of the skin that have been previously
damaged
are also at an increased risk for developing lichen sclerosus. Lastly, having a
family history
of the condition or other autoimmune diseases can put you at an increased risk of contracting the condition.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.tandfonline.com/doi/full/10.2147/IJWH.S191200" target="_blank" rel="noopener noreferrer">Vulvar lichen sclerosus: current perspectives</a> (2022)</li>
<li><a href="https://www.mdpi.com/1660-4601/18/13/7153" target="_blank" rel="noopener noreferrer">Pediatric vulvar lichen sclerosus– a review of the literature</a> (2021)</li>
<li><a href="https://www.hindawi.com/journals/ogi/2020/7480754/" target="_blank" rel="noopener noreferrer">Etiology, clinical features, and diagnosis of vulvar lichen sclerosus: A scoping review</a> (2020)</li>
<li><a href="https://www.sciencedirect.com/science/article/abs/pii/S0090429519308702" target="_blank" rel="noopener noreferrer">Pathophysiology, clinical manifestations, and treatment of lichen sclerosus: A systematic review</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LichenSclerosus;