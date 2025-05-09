import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const BaloDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Balo disease / concentric sclerosis";
  const image = "/img/diseases/balo-disease.png";
  const description = `Balo disease, also known as concentric sclerosis or Balo concentric sclerosis, is a type of
multiple sclerosis
that is rare and very rapidly progressive. The disease can be best characterized by the alternating bands of intact and lost myelin (the fatty substance that encapsulates and protects the brain’s nerve fibers) throughout different parts of the brain or brain stem, as detected on MRI. While it normally is identified in adults, children may also contract the disease.`;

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
            <p>Headaches, seizures, intellectual impairment, involuntary muscle spasms, fevers, and gradual paralysis.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Currently, the research is limited. However, given its similarity to multiple sclerosis, it is important to rule out this as well as other diseases that share symptoms. You can find more information on multiple sclerosis
here
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>There are
conflicting reports
regarding whether males and females have an equal incidence of Balo disease or that females are at higher risk than males.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/32531753/" target="_blank" rel="noopener noreferrer">Balo’s concentric sclerosis: An atypical demyelinating disease in pediatrics</a> (2020)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34261000/" target="_blank" rel="noopener noreferrer">Baló’s concentric sclerosis – A rare entity within the spectrum of demyelinating diseases</a> (2021)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34011576/" target="_blank" rel="noopener noreferrer">Clinical and Radiologic Features, Pathology, and Treatment of Baló Concentric Sclerosis</a> (2021)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34401123/" target="_blank" rel="noopener noreferrer">Balo’s Concentric Sclerosis with monophasic course: A report of 2 cases</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BaloDisease;