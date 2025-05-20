import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Igg4RelatedSclerosingDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "IgG4-related sclerosing disease";
  const image = "/img/diseases/igg4-related-sclerosing-disease.png";
  const description = `A systemic fibroinflammatory disease
that has the potential to impact all organ systems, but tends to affect the following organs: pancreas, bile ducts, lacrimal glands, major salivary glands (parotid, submandibular, sublingual), lungs, kidneys, aorta, meninges, and thyroid gland.`;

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
            <p>Depending on the organ system that is affected, symptoms will vary. Generally speaking, most patients experience lymph node enlargement or weight loss. In patients with pancreatic involvement, there are sometimes instances of jaundice, abdominal pain, flatulence, and nausea. People who experience retroperitoneal fibrosis with this condition may experience back or flank pain. Those with salivary or lacrimal gland involvement might also experience dry mouth and/or eyes, but this is less common.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>A
cute acalculous cholecystitis, IgG4-related cholecystitis, and pancreatic cancer.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>More commonly seen in
males
than females. Genetic triggers, such as human leukocyte antigen
(HLA) haplotypes
,
may be involved in the condition’s development.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://ard.bmj.com/content/82/7/957.abstract" target="_blank" rel="noopener noreferrer">Incidence, prevalence and mortality of IgG4-related disease in the USA: a claims-based analysis of commercially insured adults</a> (2023)</li>
<li><a href="https://fortuneonline.org/articles/pulmonary-hyalinizing-granuloma-with-elevated-igg4-levels-a-link-to-igg4related-sclerosing-disease.html" target="_blank" rel="noopener noreferrer">Pulmonary hyalinizing granuloma with elevated IgG4 levels, A link to IgG4-related sclerosing disease?</a> (2021)</li>
<li><a href="https://www.hindawi.com/journals/cjgh/2021/1959832/" target="_blank" rel="noopener noreferrer">IgG4-related sclerosing cholangitis: Rarely, diagnosed but not a rare disease</a> (2021)</li>
<li><a href="https://www.journalrheumatology.or.id/index.php/ijr/article/view/189" target="_blank" rel="noopener noreferrer">Pathogenesis, clinical presentations and diagnosis of IgG4-related disease: a review</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Igg4RelatedSclerosingDisease;