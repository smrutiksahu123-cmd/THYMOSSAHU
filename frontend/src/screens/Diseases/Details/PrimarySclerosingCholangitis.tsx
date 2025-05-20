import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PrimarySclerosingCholangitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Primary sclerosing cholangitis";
  const image = "/img/diseases/primary-sclerosing-cholangitis.png";
  const description = `Characterized by inflammation and destruction of the bile ducts, a series of tubes carrying bile (digestive fluid) from the liver to the small intestine.`;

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
            <p>Itching, jaundice, fatigue, abdominal pain, enlarged liver and spleen, fever, chills, and weight loss.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Inflammatory bowel disease (
Crohn’s disease
and
ulcerative colitis
), malignancies,
autoimmune hepatitis
, thyroid disease,
type 1 diabetes
, and
celiac disease
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Twice as prevalent in males
and in those with
Northern European heritage
, a
previous biliary surgery
, and
cytomegalovirus infection
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://aasldpubs.onlinelibrary.wiley.com/doi/full/10.1002/hep.32771" target="_blank" rel="noopener noreferrer">AASLD practice guidance on primary sclerosing cholangitis and cholangiocarcinoma</a> (2022)</li>
<li><a href="https://faseb.onlinelibrary.wiley.com/doi/10.1096/fasebj.2022.36.S1.R2972" target="_blank" rel="noopener noreferrer">Mast cells contribute to hepatic neurokinin1 receptor signaling, subsequent biliary damage and peribiliary fibrosis via TGF-β1 signaling in MDR2-/-Mouse model of primary sclerosing cholangitis</a> (2022)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7829069/" target="_blank" rel="noopener noreferrer">Primary sclerosing cholangitis</a> (2021)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7284173/" target="_blank" rel="noopener noreferrer">Gut microbiome in primary sclerosing cholangitis: A review</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrimarySclerosingCholangitis;