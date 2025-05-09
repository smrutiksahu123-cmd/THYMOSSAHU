import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const RaynaudsSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Raynaud’s syndrome";
  const image = "/img/diseases/raynauds-syndrome.png";
  const description = `Narrowing of arteries that carry blood from the heart to other parts of the body, known as vasospasm attacks, results in reduced blood flow in the fingers and toes and is typically triggered by cold temperatures and emotional stress.`;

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
            <p>Common signs and symptoms for both primary and secondary Raynaud’s include affected body parts feeling numb, cold, or painful, color changes in fingers or toes, and warmth and throbbing as blood returns to affected areas following an attack. Skin sores and gangrene (decay of body tissues) may form in severe cases of secondary Raynaud’s.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Raynaud’s Disease (primary) :
Currently, none known.
Raynaud’s Phenomenon (secondary):
SLE
,
scleroderma
,
Sjogren’s syndrome
,
rheumatoid arthritis
, Buerger disease, pulmonary hypertension, atherosclerosis, cryoglobulinemia, and thyroid disorders.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Raynaud’s Disease (primary) :
Females
are at greater risk for developing Raynaud’s disease. Raynaud’s disease also occurs in most people
before the age of 30
. Research has also pointed to
family history
of Raynaud’s disease as being a risk factor.
Raynaud’s Phenomenon (secondary):
More likely to develop
after the age of 30
. Pre-existing
autoimmune diseases
and other conditions increase the risk of having Raynaud’s phenomenon. Studies have shown that
environmental factors
such as exposure to vinyl chloride are associated with developing the condition.
Smoking
is another risk factor for Raynaud’s phenomenon.</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>Rahel’s Story: MCTD, Raynaud’s, & Living with Gratitude</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.gavinpublishers.com/article/view/unilateral-video-assisted-thoracoscopic-sympathectomy-in-the-treatment-of-raynauds-syndrome:-a-case-report" target="_blank" rel="noopener noreferrer">Unilateral video-assisted thoracoscopic sympathectomy in the treatment of Raynaud’s syndrome: A case report</a> (2022)</li>
<li><a href="https://rsdjournal.org/index.php/rsd/article/view/25194" target="_blank" rel="noopener noreferrer">Management of Raynaud’s syndrome following local anesthesia in dentistry</a> (2022)</li>
<li><a href="https://www.monz.pl/Impact-of-physical-therapy-on-the-condition-of-a-patient-with-carpal-tunnel-syndrome,133956,0,2.html" target="_blank" rel="noopener noreferrer">Impact of physical therapy on the condition of a patient with carpal tunnel syndrome and Raynaud’s disease</a> (2021)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/1358863X20983455" target="_blank" rel="noopener noreferrer">Raynaud’s phenomenon and related vasospastic disorders</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RaynaudsSyndrome;