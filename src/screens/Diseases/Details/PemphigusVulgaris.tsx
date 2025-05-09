import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PemphigusVulgaris: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Pemphigus vulgaris";
  const image = "/img/diseases/pemphigus-vulgaris.png";
  const description = `The more common of the two forms of pemphigus, which is an autoimmune disease that causes blisters on your skin and mucous membranes to rupture, creating open sores that may become infected.`;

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
            <p>Mouth blisters, skin or genital mucous membrane blisters, swollen or reddened skin around the nails, hoarse voice, nasal congestion, nutritional deficiencies, and nasal bleeding.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>If left untreated, pemphigus vulgaris can cause life-threatening erosions in the skin, mucosal membranes, and other tissues. It has also been linked to secondary bacterial infections, fungal infections such as candida, viral infections like herpes simplex, anxiety, and depression.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Triggers for autoantibodies’ attacks on the skin and mucous membrane cells remains a mystery, but on rare occasions may follow using
certain drugs such as angiotensin-converting enzyme inhibitors or penicillamine.
The risk of incidence for pemphigus vulgaris is more significant beginning with
middle-age
and was found to be higher for those of
Middle Eastern or Jewish ancestry.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://europepmc.org/article/med/34152662" target="_blank" rel="noopener noreferrer">Critical appraisal of different triggerin pathways for the pathobiology of pemphigus vulgaris- A review</a> (2021)</li>
<li><a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2028564" target="_blank" rel="noopener noreferrer">Rituximab versus mycophenolate mofetil in patients with pemphigus vulgaris</a> (2021)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7319750/" target="_blank" rel="noopener noreferrer">Pemphigus vulgaris and bullous pemphigoid: Update on the diagnosis and treatment</a> (2020)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/jdv.16752?casa_token=oetUmodvl_4AAAAA%3AxscJx1GHyecaJp2KmlvtEcCA9qDp5qESI2Bd150h46sDc9_YaRmwg4wNS_LhvTEOtwsRBw-Q0b41zDpS" target="_blank" rel="noopener noreferrer">Updated S2K guidelines on the management of pemphigus vulgaris and foliaceus initiated by the european academy of dermatology and venereology (EADV)</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PemphigusVulgaris;