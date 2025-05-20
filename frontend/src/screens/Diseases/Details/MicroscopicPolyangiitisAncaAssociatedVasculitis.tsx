import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const MicroscopicPolyangiitisAncaAssociatedVasculitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Microscopic polyangiitis / ANCA-associated vasculitis";
  const image = "/img/diseases/microscopic-polyangiitis-anca-associated-vasculitis.png";
  const description = `Also called “ANCA-associated vasculitis,” MPA involves blood vessel inflammation that damages organ systems, nerves, skin, and joints. Often associated with anti-
neutrophil
cytoplasmic antibodies (ANCA), antibodies directed against certain constituents of white blood cells.`;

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
            <p>Shortness of breath, coughing up blood, malaise, fatigue, fever, loss of appetite, weight loss, rashes, muscle and joint pain, abnormal sensations due to nerve damage, numbness, loss of strength, leg swelling, dark-colored urine, tiredness, weakness, sinus issues, and ear and eye problems.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Kidney diseases,
glomerulonephritis
, palpable purpura, uveitis, and
rheumatoid arthritis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>MPA most commonly affects people in their
50s and 60s
. While
specific genes and immune system dysfunction
are suspected of being involved, there is no known specific cause.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.nature.com/articles/s41584-022-00819-y" target="_blank" rel="noopener noreferrer">Genetics of ANCA-associated vasculitis: role in pathogenesis, classification and management</a> (2022)</li>
<li><a href="https://rmdopen.bmj.com/content/9/3/e003082.abstract" target="_blank" rel="noopener noreferrer">Systematic literature review informing the 2022 update of the EULAR recommendations for the management of ANCA-associated vasculitis (AAV): part 1– treatment of granulomatosis with polyangiitis and microscopic polyangiitis</a> (2022)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7536742/" target="_blank" rel="noopener noreferrer">Treatment of granulomatosis with polyangiitis and microscopic polyangiitis</a> (2020)</li>
<li><a href="https://academic.oup.com/rheumatology/article/59/Supplement_3/iii42/5826908" target="_blank" rel="noopener noreferrer">An update on the epidemiology of ANCA-associated vasculitis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MicroscopicPolyangiitisAncaAssociatedVasculitis;