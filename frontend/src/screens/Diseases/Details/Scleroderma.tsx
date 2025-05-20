import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Scleroderma: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Scleroderma";
  const image = "/img/diseases/scleroderma.png";
  const description = `An overproduction of collagen protein which leads to the hardening and inflammation of connective tissues and skin. Scleroderma can be localized, meaning it only affects the skin, or it can be systemic, meaning it affects other parts of the body as well (such as the heart, lungs, kidneys, and digestive tract).`;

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
            <p>Patches of skin that are hard and thick, rigid joints and joint pain, fatigue, heartburn, calcium deposits under the skin, weight loss, hair loss, red spots on the body, decreased blood flow to fingers, persistent cough, painful mucosal membranes (such as in the vaginal area), and gastrointestinal problems.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Lupus
,
Sjögren’s syndrome
,
autoimmune thyroiditis
, hypothyroidism,
rheumatoid arthritis
, cardiovascular disease,
type 1 diabetes
, and fibromyalgia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>As
scleroderma is four times more likely to develop in females
, researchers believe that sex may play a role in the development of this disease. Localized scleroderma has also been shown to be more common in people of European descent, while systemic scleroderma was
shown to be more common in African Americans or Choctaw Native Americans
. An environmental risk factor –
exposure to silica – has also been associated with scleroderma
.</p>
        </section>

        
      </main>
      <Footer />
    </div>
  );
};

export default Scleroderma;