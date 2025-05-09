import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const SmallFiberSensoryNeuropathy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Small fiber sensory neuropathy";
  const image = "/img/diseases/small-fiber-sensory-neuropathy.png";
  const description = `SFSN affects the small fibers of the peripheral nervous system, resulting in sensory disturbances which affect different areas of the body. The two types of SFSN are length-dependent SFSN, and non-length-dependent SFSN and these differ based on the location of the symptoms.`;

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
            <p>Burning pain or coldness, electric shock-like brief painful sensations, dry eyes, dry mouth, postural lightheadedness, presyncope, syncope, abnormal sweating, erectile dysfunction, nausea, vomiting, diarrhea, constipation, early satiety, and difficulty with urinary frequency.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>HIV,
Guillain-Barré syndrome
,
chronic inflammatory demyelinating polyneuropathy
,
celiac disease
, hepatitis,
systemic lupus erythematosus
, and
Sjögren’s syndrome
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>As opposed to length-dependent SFSN, non-length-dependent SFSN is more likely to affect
females and has an earlier onset
. The non-length-dependent form also has a higher association with
immune-mediated conditions.
Diabetes
has also been identified as a common precursor to developing SFSN.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://onlinelibrary.wiley.com/doi/10.1111/jdi.13616" target="_blank" rel="noopener noreferrer">Corneal confocal microscopy: A useful tool for diagnosis of small fiber neuropathy in type 2 diabetes</a> (2021)</li>
<li><a href="https://n.neurology.org/content/99/21/962" target="_blank" rel="noopener noreferrer">Teaching neuroimage: Absence of wrinkles in small fiber neuropathy</a> (2021)</li>
<li><a href="https://www.mdpi.com/1873-149X/28/4/35" target="_blank" rel="noopener noreferrer">Small fiber neuropathy in sarcoidosis</a> (2021)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/epdf/10.1111/jns.12424" target="_blank" rel="noopener noreferrer">Small and large fiber sensory polyneuropathy in type 2 diabetes: Influence of diagnostic criteria on neuropathy subtypes</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SmallFiberSensoryNeuropathy;