import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const TakayasuArteritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Takayasu arteritis";
  const image = "/img/diseases/takayasu-arteritis.png";
  const description = `Takayasu’s arteritis is a rare form of vasculitis caused by inflammation of the aorta—the large artery that carries blood from the heart to the rest of the body—and its major branches. It is believed to be immune-mediated, meaning the immune system may mistakenly attack the arteries, causing damage and narrowing.`;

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
            <p>Symptoms occur in two phases:
The first, or
systemic phase
, reflects active inflammation and includes fever, fatigue, weight loss, arthritis, and non-specific aches and pains.
The second, or
occlusive phase
, results from the narrowing of affected arteries and may include limb pain during activity, vision problems, dizziness when standing, and headaches.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Rarely, Takayasu’s arteritis may occur alongside
Crohn’s disease
or
autoimmune thyroiditis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Takayasu’s arteritis is most likely to develop in
females who are 40 years or younger
. The condition is also common among those of
Asian descent
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/39855247/" target="_blank" rel="noopener noreferrer">Takayasu arteritis: a geographically distant but immunologically proximal MHC-I-opathy</a> (2025)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/39221891/" target="_blank" rel="noopener noreferrer">Update on Takayasu arteritis: Year in review 2024</a> (2024)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36588528/" target="_blank" rel="noopener noreferrer">Updates in the diagnosis and management of Takayasu’s arteritis</a> (2023)</li>
<li><a href="https://www.jnma.com.np/jnma/index.php/jnma/article/view/7685" target="_blank" rel="noopener noreferrer">Takayasu’s Arteritis: A case report</a> (2022)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/0883073821991287" target="_blank" rel="noopener noreferrer">Neuroimaging of children with Takayasu Arteritis</a> (2021)</li>
<li><a href="https://pimr.org.in/2020-vol8-issue-2/caseReports_v2.pdf" target="_blank" rel="noopener noreferrer">Takayasu arteritis in prenancy: A case series</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TakayasuArteritis;