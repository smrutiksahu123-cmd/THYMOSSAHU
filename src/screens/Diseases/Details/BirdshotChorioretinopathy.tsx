import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const BirdshotChorioretinopathy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Birdshot chorioretinopathy";
  const image = "/img/diseases/birdshot-chorioretinopathy.png";
  const description = `A rare form of posterior uveitis that affects the retina and choroid of the eye. Researchers are still determining if the condition has an autoimmune etiology or if it is triggered by a pathogen.`;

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
            <p>Floaters (specs appearing in the line of vision), flashes, inability to see well at night (night blindness), and blurry or hazy vision.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>At this point, researchers have yet to discover other conditions that coexist consistently with birdshot uveitis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Birdshot uveitis is more common among
Caucasians
. Additionally, the disease tends to occur between the ages of
30-60
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36013011/" target="_blank" rel="noopener noreferrer">Birdshot Chorioretinopathy: A Review</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35353656/" target="_blank" rel="noopener noreferrer">Birdshot Chorioretinopathy: Resistant versus Responsive</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37257177/" target="_blank" rel="noopener noreferrer">HISTOPATHOLOGIC CONFIRMATION OF LYMPHOCYTIC INFILTRATION OF THE OPTIC NERVE AND INNER RETINA IN BIRDSHOT CHORIORETINOPATHY</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35379982/" target="_blank" rel="noopener noreferrer">Progress in the genetics of uveitis</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BirdshotChorioretinopathy;