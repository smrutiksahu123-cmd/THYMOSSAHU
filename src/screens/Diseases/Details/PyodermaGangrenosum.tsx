import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PyodermaGangrenosum: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Pyoderma gangrenosum";
  const image = "/img/diseases/pyoderma-gangrenosum.png";
  const description = `Pyoderma gangrenosum (PG) is a rare skin condition characterized by small, red blisters that typically develop into swollen, open, painful ulcers. The size of these sores varies, and they often appear on the legs but can occur anywhere on the body. PG is commonly associated with underlying conditions, such as inflammatory or autoimmune diseases, though it can also develop independently. The exact cause remains unknown, but PG is suspected to be an autoimmune disorder. Skin trauma, including minor cuts or puncture wounds, can act as triggers for new ulcers.`;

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
            <p>Small, red bumps on the skin that progress to open sores, ulcers that can enlarge and become painful, lesions commonly appearing on the legs but potentially occurring anywhere on the body.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Ulcerative colitis, Crohn’s disease, rheumatoid arthritis, depression, leukemia, monoclonal gammopathy, chronic active hepatitis, granulomatosis with polyangiitis, PAPA syndrome.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Although the exact cause is unknown, certain factors increase the risk of developing PG. It most commonly affects individuals between the ages of 20 and 50. People with inflammatory bowel disease (IBD), arthritis, or blood disorders have a higher risk. A genetic predisposition is also suspected. Additionally, the use of levamisole-adulterated cocaine has been linked to PG.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35606650/" target="_blank" rel="noopener noreferrer">Pyoderma Gangrenosum: An Updated Literature Review on Established and Emerging Pharmacological Treatments</a> (2022)</li>
<li><a href="https://journals.lww.com/idoj/fulltext/2022/13020/pyoderma_gangrenosum_with_splenic_abscess__a_rare.12.aspx" target="_blank" rel="noopener noreferrer">Pyoderma gangrenosum with splenic abscess- A rare association</a> (2022)</li>
<li><a href="https://systems.enpress-publisher.com/index.php/ti/article/view/1474" target="_blank" rel="noopener noreferrer">Peristomal pyoderma gangrenosum successfully treated with cyclosporine</a> (2022)</li>
<li><a href="http://www.odermatol.com/issue-in-html/2022-3-14-pyoderma_gangrenosum/" target="_blank" rel="noopener noreferrer">Pyoderma gangrenosum in a patient with metastatic breast cancer</a> (2021)</li>
<li><a href="https://www.ijord.com/index.php/ijord/article/view/1091" target="_blank" rel="noopener noreferrer">A puzzling diagnosis: mycosis fungoides masquerading as pyoderma gangrenosum</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PyodermaGangrenosum;