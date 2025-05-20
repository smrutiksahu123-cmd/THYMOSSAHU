import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const OpticNeuritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Optic Neuritis";
  const image = "/img/diseases/optic-neuritis.png";
  const description = `Optic neuritis is an inflammation of the optic nerve that can cause sudden vision loss, eye pain, and color vision changes. It is considered an immune-mediated condition, meaning that the immune system mistakenly targets the optic nerve. While optic neuritis can occur on its own, it is frequently associated with autoimmune diseases such as
multiple sclerosis
(MS),
neuromyelitis optica spectrum disorder
(NMOSD), and myelin oligodendrocyte glycoprotein antibody-associated disease (MOGAD). In some cases, optic neuritis may be the first symptom of an underlying autoimmune or demyelinating disorder.`;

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
            <p>Sudden vision loss in one eye, pain with eye movement, blurred or dim vision, reduced color perception, flashing lights (photopsia), and a decrease in visual field or peripheral vision.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Optic neuritis is commonly associated with autoimmune and demyelinating diseases such as multiple sclerosis (MS), neuromyelitis optica spectrum disorder (NMOSD), and myelin oligodendrocyte glycoprotein antibody-associated disease (MOGAD). It may also occur alongside systemic autoimmune diseases like
systemic lupus erythematosus
(SLE) and
sarcoidosis
, although less commonly.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Risk factors for developing optic neuritis include being between the ages of 20 and 40, female sex, genetic predisposition to autoimmune diseases, and having a history of multiple sclerosis (MS), neuromyelitis optica spectrum disorder (NMOSD), or myelin oligodendrocyte glycoprotein antibody-associated disease (MOGAD).
In rare cases, optic neuritis has been associated with infections such as measles, mumps, rubella, Epstein-Barr virus, and herpes viruses. Older formulations of rabies vaccine, no longer in use, were historically linked to optic neuritis.
Optic neuritis is relatively uncommon but is one of the most frequent early signs of multiple sclerosis. Studies suggest that approximately 15% to 20% of people with MS experience optic neuritis as their first clinical event.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/40275430/" target="_blank" rel="noopener noreferrer">Optimising the Evaluation of Optic Neuritis YouTube Videos: A Call for Multimedia-Specific Tools and Audience-Oriented Approaches</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/40214955/" target="_blank" rel="noopener noreferrer">Multi-omics Mendelian Randomization Reveals Immunometabolic Signatures of the Gut Microbiota in Optic Neuritis and the Potential Therapeutic Role of Vitamin B6</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/40208094/" target="_blank" rel="noopener noreferrer">Assessment and Outcomes of Pediatric Optic Neuritis in a Tertiary Children’s Hospital in the United Kingdom: A 10-Year Retrospective Review</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36155661/" target="_blank" rel="noopener noreferrer">Optic neuritis and autoimmune optic neuropathies: advances in diagnosis and treatment</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37542657/" target="_blank" rel="noopener noreferrer">An update on optic neuritis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34427197/" target="_blank" rel="noopener noreferrer">Approach to optic neuritis: An update</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OpticNeuritis;