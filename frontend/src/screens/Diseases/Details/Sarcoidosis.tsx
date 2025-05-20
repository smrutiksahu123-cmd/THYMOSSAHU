import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Sarcoidosis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Sarcoidosis";
  const image = "/img/diseases/sarcoidosis.png";
  const description = `Characterized by the growth of granulomas, which are abnormal accumulations of inflammatory immune system cells called macrophages. Granulomas can appear in various parts of the body but are typically found in the lungs and lymph nodes.`;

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
            <p>Persistent dry cough, swollen lymph nodes, fatigue, flu-like symptoms, rashes, lesions, skin discoloration and growths. Symptoms and severity vary between individuals. Many people with sarcoidosis experience no symptoms.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hyperlipidemia, thyroid diseases, diabetes, bronchiectasis, neoplasm, osteoporosis, anemia, coronary heart disease, asthma, gastric/duodenal ulcers, allergy, sleep apnea, hypertension, chronic renal diseases, and COPD.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>African Americans are up to
3x more likely
to be diagnosed with sarcoidosis. A
family history
of sarcoidosis has also been shown to increase incidence.
Females are typically more at risk
for developing the disease than males.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0274381" target="_blank" rel="noopener noreferrer">Antibody profile in sarcoidosis, analysis from the GRADS sarcoidosis cohort</a> (2022)</li>
<li><a href="https://pipd.ncipd.org/index.php/pipd/article/view/49-1-5_sarcoidosis" target="_blank" rel="noopener noreferrer">Sarcoidosis</a> (2021)</li>
<li><a href="https://journals.lww.com/co-pulmonarymedicine/fulltext/2021/09000/genetics_in_sarcoidosis.20.aspx" target="_blank" rel="noopener noreferrer">Genetics in sarcoidosis</a> (2021)</li>
<li><a href="https://medicaljournalssweden.se/actadv/article/view/1712" target="_blank" rel="noopener noreferrer">Annular sarcoidosis with geographic appearance in a patient with systemic sarcoidosis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Sarcoidosis;