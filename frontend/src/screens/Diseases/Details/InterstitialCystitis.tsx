import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const InterstitialCystitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Interstitial cystitis / Recurrent Urinary Tract Infections";
  const image = "/img/diseases/interstitial-cystitis.png";
  const description = `Interstitial cystitis is a chronic bladder condition that results in bladder pressure, bladder pain and pelvic pain. While interstitial cystitis has not yet been confirmed as an autoimmune disease,
researchers
have found indirect evidence indicating its possible autoimmune nature.`;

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
            <p>Interstitial cystitis (IC) is a general term for chronic bladder pain and is commonly diagnosed when a person consistently presents with urinary tract infection symptoms with or without positive urine culture. In men, IC can present as frequent urination, pelvic pain, pain between the scrotum and anus, the urgent need to urinate, pain and discomfort while urinating, low back pain, and pain during sexual intercourse.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Irritable bowel syndrome (IBS), Sjogren’s syndrome , endometriosis , fibromyalgia syndrome, Myalgic encephalomyelitis (ME)/ Chronic fatigue syndrome (CFS) , and anxiety disorders.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Interstitial cystitis is more prevalent in females . Symptoms of the disease appear before the age of 30. Having fair skin and red hair has also been identified as a potential risk factor.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.auajournals.org/doi/full/10.1097/JU.0000000000002756" target="_blank" rel="noopener noreferrer">Diagnosis and treatment of interstitial cystitis/bladder pain syndrome</a> (2022)</li>
<li><a href="https://www.nature.com/articles/s41467-021-27233-4" target="_blank" rel="noopener noreferrer">A H2O2-activatable nanoprobe for diagnosing intersitital cystitis and liver ischemia-reperfusuon injury via multispectral optoacoustic tomography and NIR-II fluorescent imaging</a> (2021)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/iju.14229" target="_blank" rel="noopener noreferrer">Interstitial cystitis/bladder pain syndrome: The evolving landscape, animal models and future perspective</a> (2020)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/iju.14234" target="_blank" rel="noopener noreferrer">Clinical guidelines for interstitisal cystitis/bladder pain syndrome</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InterstitialCystitis;