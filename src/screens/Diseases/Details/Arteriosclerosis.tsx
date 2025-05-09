import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Arteriosclerosis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Arteriosclerosis";
  const image = "/img/diseases/arteriosclerosis.png";
  const description = `Thickening and stiffening of the blood vessels cause restricted blood flow to the organs and tissues. Arteriosclerosis can cause a buildup of blood cells and fatty deposits in the arteries, which can enter the bloodstream and potentially cause a blood clot.`;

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
            <p>While mild forms tend not to feature symptoms, moderate to severe cases might. Symptoms typically do not present until an artery is already narrowed or clogged, limiting its ability to supply enough blood or oxygen to the body. Blood clots may also occur before the appearance of symptoms, which can trigger either heart attacks or strokes. When symptoms do appear, they typically depend on which arteries are affected:
If the heart arteries are impacted, you might experience chest pain.
If the arteries leading to your brain are affected, you might experience numbness/weakness in your arms/legs, difficulty speaking, temporary vision loss in one eye, or drooping face muscles.
If the arteries in your arms or legs are impacted, leg pain when walking or decreased blood pressure in certain limbs may develop.
If the arteries leading to your kidneys are affected, high blood pressure or kidney failure can occur.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Coronary artery disease, carotid artery disease, peripheral artery disease, aneurysms, chronic kidney disease, arthritis, lupus, psoriasis, inflammatory bowel disease, and transient ischemic attacks.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Aging
is a risk factor for arteriosclerosis, as arteries harden as one grows older. Other risks include
high blood pressure
,
high cholesterol
,
high levels of C-reactive protein (CRP)
,
diabetes
,
obesity
,
sleep apnea
,
tobacco use
, a
family history
of early heart disease, a
lack of exercise
, and
unhealthy diet
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34421089/" target="_blank" rel="noopener noreferrer">Crosstalk between Iron and Arteriosclerosis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37511551/" target="_blank" rel="noopener noreferrer">Atherosclerosis, Diabetes Mellitus, and Cancer: Common Epidemiology, Shared Mechanisms, and Future Management</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37469518/" target="_blank" rel="noopener noreferrer">Macrophage death in atherosclerosis: potential role in calcification</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37446157/" target="_blank" rel="noopener noreferrer">Immunomodulation Therapies for Atherosclerosis: The Past, the Present, and the Future</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Arteriosclerosis;