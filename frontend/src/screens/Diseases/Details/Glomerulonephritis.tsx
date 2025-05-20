import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Glomerulonephritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Glomerulonephritis";
  const image = "/img/diseases/glomerulonephritis.png";
  const description = `Glomerulonephritis (GN) is the name given to various conditions that develop when the kidney’s glomeruli become inflamed. This inflammation
limits their ability to filter and remove excess fluids
from the blood and pass them into the urine.
Kidney failure
can occur if the glomeruli are damaged by this inflammation. GN type is distinguished by onset speed; acute (severe and sudden in onset) or chronic (long-developing). GN can occur independently (as
primary
GN) or as a feature of another disease (as
secondary
GN).`;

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
            <p>Pink, brown, or foamy urine, hypertension, and swelling in the face, hands, feet, or abdomen.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>In the case of secondary GN, coexisting conditions include
autoimmune lymphoproliferative syndrome
(
ALPS
),
systemic lupus erythematosus
,
diabetes
, or
polyarteritis nodosa
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>GN can sometimes be traced to
hereditary causes
, but otherwise, the cause remains unknown. Risk factors include
infections
(such as post-streptococcal glomerulonephritis, bacterial endocarditis, and viral infections), coexisting
autoimmune disease
(such as
lupus
,
Goodpasture’s syndrome
, or
IgA nephropathy
), vasculitis, polyarteritis, high blood pressure, diabetic kidney disease, focal segmental glomerulosclerosis, and certain
cancers
(like multiple myeloma, lung cancer, and chronic lymphocytic leukemia).</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>Claire’s Story: Gender Bias & The Long Road to Diagnosis</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35457026/" target="_blank" rel="noopener noreferrer">The Role of Inflammasomes in Glomerulonephritis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36635359/" target="_blank" rel="noopener noreferrer">Glomerulonephritis: immunopathogenesis and immunotherapy</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36990134/" target="_blank" rel="noopener noreferrer">Glomerulonephritis and inflammatory bowel disease: A tale of gut-kidney axis dysfunction</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35870511/" target="_blank" rel="noopener noreferrer">Microbiota and glomerulonephritis: An immunological point of view</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36835304/" target="_blank" rel="noopener noreferrer">The Human Virome and Its Crosslink with Glomerulonephritis and IgA Nephropathy</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36422760/" target="_blank" rel="noopener noreferrer">Association between COVID-19 vaccination and relapse of glomerulonephritis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Glomerulonephritis;