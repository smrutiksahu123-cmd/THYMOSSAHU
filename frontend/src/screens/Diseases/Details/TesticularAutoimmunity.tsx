import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const TesticularAutoimmunity: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Testicular autoimmunity / autoimmune orchitis";
  const image = "/img/diseases/testicular-autoimmunity.png";
  const description = `Testicular autoimmunity arises in the forms of testicular vasculitis and orchitis.
These two conditions can significantly decrease sperm production and cause symptoms associated with testicular discomfort.`;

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
            <p>Swollen testicles (one or both), mild-to-severe testicular pain, fever, nausea and vomiting, general malaise, infertility, scrotal pain, and urinary tract infection symptoms.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Arthritis,
polyarteritis nodosa
,
Behçet’s disease
,
Henoch-Schönlein purpura
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Previous
cases
of infectious orchitis, general severe infections, having had a vasectomy, having cystic fibrosis, and prior viral infection.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.mdpi.com/1422-0067/24/4/3371" target="_blank" rel="noopener noreferrer">Complementing testicular immune regulation: The relationship between Sertoli cells, complement, and the immune response</a> (2023)</li>
<li><a href="https://link.springer.com/article/10.1007/s00018-022-04632-4" target="_blank" rel="noopener noreferrer">Activin A and CCR2 regulate macrophage function in testicular fibrosis caused by experimental autoimmune orchitis</a> (2022)</li>
<li><a href="https://karger.com/uin/article-abstract/106/11/1100/829246/Reassessment-of-a-Decade-of-Experience-on?redirectedFrom=fulltext" target="_blank" rel="noopener noreferrer">Reassessment of a decade of experience of testicular torsion: Are we making a mistake?</a> (2022)</li>
<li><a href="https://www.frontiersin.org/articles/10.3389/fimmu.2020.583135/full" target="_blank" rel="noopener noreferrer">Pathomechanisms of autoimmune based testicular inflammation</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TesticularAutoimmunity;