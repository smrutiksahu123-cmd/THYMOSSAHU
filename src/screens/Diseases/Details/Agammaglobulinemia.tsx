import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Agammaglobulinemia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Agammaglobulinemia";
  const image = "/img/diseases/agammaglobulinemia.png";
  const description = `Characterized by the attack of antibodies known as gammaglobulins (responsible for defending the body from infection), leaving those affected very susceptible to illnesses, which then progress aggressively and are more likely to prove deadly.  Subtypes include the more common Bruton agammaglobulinemia, which is linked to the male X gene and thus found exclusively in males, and the autosomal recessive type, only occasionally affecting females.`;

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
            <p>Serial bacterial infections (including frequent bronchitis episodes), chronic diarrhea, conjunctivitis, otitis media, pneumonia, sinusitis, skin infections, and upper respiratory tract infections.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Severe arthritis (in children if infected by mycoplasma bacteria), serial bacterial infections (due to failed immune responses of defective B-lymphocytes),
dermatomyositis
, and pre-existing autoimmune diseases.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Male sex
and
genetic factors
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37219739/" target="_blank" rel="noopener noreferrer">A Registry Study of 240 Patients with X-Linked Agammaglobulinemia Living in the USA</a> (2023)</li>
<li><a href="https://link.springer.com/article/10.1007/s10875-023-01534-3" target="_blank" rel="noopener noreferrer">Hemizygous BTK Gene Variant Causing X-Linked Agammaglobulinemia in Two Siblings</a> (2023)</li>
<li><a href="https://www.jacionline.org/article/S0091-6749(21)02559-8/fulltext" target="_blank" rel="noopener noreferrer">Outcomes among racial and ethnic minority groups with X-linked agammaglobulinemia from the USIDNET registry</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37093405/" target="_blank" rel="noopener noreferrer">Monoclonal Antibodies for COVID-19 in X-linked Agammaglobulinemia: a Case Series</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Agammaglobulinemia;