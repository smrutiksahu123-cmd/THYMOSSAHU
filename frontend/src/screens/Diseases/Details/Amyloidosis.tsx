import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Amyloidosis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Amyloidosis";
  const image = "/img/diseases/amyloidosis.png";
  const description = `Amyloidosis is a group of rare diseases characterized by the abnormal accumulation of misfolded amyloid proteins in organs and tissues. This buildup disrupts normal function and can affect various organ systems, including the kidneys, heart, liver, nervous system, and gastrointestinal tract.
While some forms of amyloidosis are hereditary, others develop due to chronic inflammatory conditions, plasma cell disorders, or unknown causes. Amyloidosis is not classified as a primary autoimmune disease, but certain types, such as AA amyloidosis, are associated with chronic inflammatory and autoimmune diseases.
There are several types of amyloidosis, including:
AA amyloidosis (secondary amyloidosis):
Caused by chronic inflammation and the overproduction of serum amyloid A (SAA) protein, which misfolds and deposits in organs.
AL amyloidosis (primary amyloidosis):
Caused by abnormal plasma cells producing misfolded immunoglobulin light chains that accumulate as amyloid fibrils. This form is often associated with multiple myeloma.`;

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
            <p>Fatigue, weight loss, swelling (edema), shortness of breath, numbness or tingling (neuropathy), enlarged tongue, difficulty swallowing, bruising, and irregular heart rhythms. Symptoms vary depending on the organs affected.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>AA amyloidosis is associated with chronic inflammatory and autoimmune diseases, particularly rheumatoid arthritis, ankylosing spondylitis, psoriatic arthritis, Crohn’s disease, and ulcerative colitis. It is also linked to chronic infections such as tuberculosis and osteomyelitis.
AL amyloidosis is commonly associated with multiple myeloma and other plasma cell disorders.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Risk factors for amyloidosis include chronic inflammatory diseases, plasma cell disorders, long-term dialysis, genetic predisposition, and certain infections.
The prevalence varies by subtype, with AL amyloidosis affecting approximately 1 in 100,000 people annually and hereditary forms being rarer. AA amyloidosis is more common in individuals with longstanding inflammatory conditions.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/39991200/" target="_blank" rel="noopener noreferrer">Clinical and Pathological Characteristics of Non-AL Amyloidosis MGRS: A Single-Center Experience Over 10 Years</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/39985185/" target="_blank" rel="noopener noreferrer">Supportive care for systemic amyloidosis: International Society of Amyloidosis (ISA) expert panel guidelines</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34517412/" target="_blank" rel="noopener noreferrer">How I treat AL amyloidosis</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Amyloidosis;