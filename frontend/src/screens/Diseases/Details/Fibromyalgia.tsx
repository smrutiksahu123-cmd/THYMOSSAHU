import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Fibromyalgia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Fibromyalgia";
  const image = "/img/diseases/fibromyalgia.png";
  const description = `Fibromyalgia is a chronic disorder characterized by widespread musculoskeletal pain, fatigue, cognitive issues (often called “fibro fog”), and sleep disturbances. It is classified as a central pain syndrome, meaning it affects how the brain and spinal cord process pain signals.
Although the exact cause is unknown, fibromyalgia is believed to result from a combination of genetic, environmental, and neurological factors.`;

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
            <p>Headaches, irritable bowel, fatigue, sleep issues, joint stiffness, brain fog (i.e., difficulty concentrating, remembering, or staying focused), tingling and numbness, anxiety, mood issues (i.e., depression, emotional sensitivity, or anxiety), generalized pain, restless leg, sensitivity to cold or heat, bladder dysfunction, painful menses, dizziness.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Fibromyalgia frequently overlaps with other chronic conditions, including: autoimmune & inflammatory diseases, such as rheumatoid arthritis, lupus , sjögren’s syndrome . chronic pain syndromes: irritable bowel syndrome (IBS), temporomandibular joint disorder (TMJ), migraines, mental health conditions (i.e., depression, anxiety, and post-traumatic stress disorder), sleep disorders (i.e., insomnia, obstructive sleep apnea, and restless legs syndrome), and interstitial cystitis/painful bladder syndrome.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>The Center for Disease Control and Prevention claims that about 4 million Americans suffer from fibromyalgia. Women are diagnosed more often than men, suggesting a potential hormonal influence. Family history also plays a role, as individuals with relatives who have fibromyalgia are more likely to develop the condition. Some infections, including viral or bacterial illnesses, have been linked to triggering or worsening symptoms. Physical or emotional trauma, such as injuries or post-traumatic stress disorder (PTSD), is another potential trigger. Years of poor posture, sedentary lifestyle, the standard Western diet, being overweight, and wearing high heels can be potential contributing factors. Additionally, people with other chronic illnesses, such as rheumatoid arthritis or lupus, have a higher risk of developing fibromyalgia, indicating a possible connection between autoimmune conditions and central pain processing dysfunction.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9561334/" target="_blank" rel="noopener noreferrer">Centralized nociplastic pain causing fibromyalgia: an emperor with no cloths?</a> (2022)</li>
<li><a href="https://www.nature.com/articles/s41584-024-01151-3" target="_blank" rel="noopener noreferrer">Behavioural therapy app for fibromyalgia</a> (2024)</li>
<li><a href="https://www.nature.com/articles/s41584-021-00679-y" target="_blank" rel="noopener noreferrer">Antibodies induce fibromyalgia symptoms</a> (2021)</li>
<li><a href="https://www.nature.com/articles/s41584-020-00506-w" target="_blank" rel="noopener noreferrer">Fibromyalgia: an update on clinical characteristics, aetiopathogenesis and treatment</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Fibromyalgia;