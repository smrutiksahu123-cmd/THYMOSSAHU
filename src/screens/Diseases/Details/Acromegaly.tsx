import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Acromegaly: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Acromegaly";
  const image = "/img/diseases/acromegaly.png";
  const description = `Overproduction of growth hormones by the pituitary gland that takes place during adulthood, resulting in excessive growth in the bones of the hands, feet, and face. Acromegaly does not impact height in adults; however, the condition can lead to gigantism in children. Slow progression may cause delays in the process of recognizing or diagnosing the disease. However, high levels of growth hormone can be dangerous, possibly leading to various health problems and complications if left untreated.`;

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
            <p>Enlarged hands/feet, changes in face shape (protruding lower jaw/brow bone, enlarged nose, thickened lips, wider spacing between teeth), coarse, thickened, or oily skin, excessive sweating, body odor, skin tags, fatigue, joint/muscle weakness or pain, limited mobility, deeper/huskier voice, severe snorting (from obstructed upper airway), vision issues, headaches, irregularities in menstrual cycles, erectile dysfunction, and a loss of interest in sex.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hypertension, high cholesterol, cardiomyopathy, osteoarthritis, type 2 diabetes mellitus, goiter, hirsutism (excessive hair growth on unexpected areas of the body), g
alactorrhea (milky nipple discharge unrelated to the normal milk production of breast-feeding), oligomenorrhea (infrequent menstrual periods),
c
olon polyps, sleep apnea, carpal tunnel syndrome, cancerous tumors, spinal cord compression/fractures, vision changes or vision loss, and gigantism (in children).</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>In about
95% of cases, the condition is caused by a pituitary gland tumor
.
Middle-aged individuals
are most commonly affected. Some professionals believe that the condition is linked to specific
genes
becoming defective.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37490954/" target="_blank" rel="noopener noreferrer">A cohort study found a high risk of end-stage kidney disease associated with acromegaly</a> (2023)</li>
<li><a href="https://link.springer.com/article/10.1007/s11102-021-01198-5" target="_blank" rel="noopener noreferrer">Prevalence of comorbidities and concomitant medication use in acromegaly: analysis of real-world data from the United States</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36983284/" target="_blank" rel="noopener noreferrer">Cognitive Dysfunction, an Increasingly Valued Long-Term Impairment in Acromegaly</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/33079318/" target="_blank" rel="noopener noreferrer">A Pituitary Society update to acromegaly management guidelines</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Acromegaly;