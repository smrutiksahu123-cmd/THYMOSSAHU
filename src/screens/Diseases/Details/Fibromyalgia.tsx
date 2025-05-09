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
            <p>Widespread pain
– Persistent, dull aching that affects both sides of the body and occurs above and below the waist.
Fatigue
– Even after adequate sleep, individuals often feel exhausted due to disrupted rest.
Cognitive issues (“fibro fog”)
– Difficulty concentrating, remembering, or staying focused.
Sleep disturbances
– Restless sleep, insomnia, or sleep disorders like restless leg syndrome.
Sensory sensitivity
– Increased sensitivity to light, noise, temperature, or touch.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Fibromyalgia frequently overlaps with other chronic conditions, including:
Autoimmune & inflammatory diseases:
Rheumatoid arthritis
,
lupus
,
Sjögren’s syndrome
.
Chronic pain syndromes:
Irritable bowel syndrome (IBS), temporomandibular joint disorder (TMJ), migraines.
Mental health conditions:
Depression, anxiety, post-traumatic stress disorder (PTSD).
Sleep disorders:
Insomnia, obstructive sleep apnea, restless legs syndrome.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Women are diagnosed more often than men, suggesting a potential hormonal or genetic influence. Family history also plays a role, as individuals with relatives who have fibromyalgia are more likely to develop the condition. Some infections, including viral or bacterial illnesses, have been linked to triggering or worsening symptoms. Physical or emotional trauma, such as injuries or post-traumatic stress disorder (PTSD), is another potential trigger. Additionally, people with other chronic illnesses, such as rheumatoid arthritis or lupus, have a higher risk of developing fibromyalgia, indicating a possible connection between autoimmune conditions and central pain processing dysfunction.</p>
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