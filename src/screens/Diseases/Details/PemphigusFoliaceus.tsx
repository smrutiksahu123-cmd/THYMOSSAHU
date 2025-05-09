import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PemphigusFoliaceus: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Pemphigus foliaceus";
  const image = "/img/diseases/pemphigus-foliaceus.png";
  const description = `Characterized by the loss of intercellular adhesion of keratinocytes (keratin-producing skin cells) in the upper parts of the epidermis (surface layer of the skin), resulting in the keratinocytes separating from each other and being replaced by fluid (making blisters).`;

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
            <p>Blisters on the back, chest, and hands when the skin is rubbed, pruritus (itchiness), localized pain in affected areas.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>S
kin infections, sepsis,
myasthenia gravis
, and thymoma.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>While the condition can affect people of any age, those most commonly affected are aged
50-60
. There does seem to be a
genetic component
of the condition because the endemic form of the condition frequently occurs in family members who are genetically related. Can be induced by
sun
exposure, certain
drugs/medications
, or viruses from
insect bites
.</p>
        </section>

        
      </main>
      <Footer />
    </div>
  );
};

export default PemphigusFoliaceus;