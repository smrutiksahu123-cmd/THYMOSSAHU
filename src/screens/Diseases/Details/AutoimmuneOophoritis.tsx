import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneOophoritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune oophoritis";
  const image = "/img/diseases/autoimmune-oophoritis.png";
  const description = `Autoantibodies attack the ovaries, disrupting their regular functioning. As a result, primary ovarian failure can occur, preventing the ovaries from producing normal amounts of the hormone estrogen, or causing the release of eggs to become irregular.`;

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
            <p>Irregular or absent menstrual period, infertility, symptoms related to ovarian cysts including abdominal cramping, bloating, nausea, and vomiting,
infertility, hot flashes, vaginal atrophy, painful intercourse.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Autoimmune polyglandular syndromes
,
SLE
, pernicious anemia,
myasthenia gravis
,
Addison’s disease
, and
Hashimoto’s thyroiditis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>At this point, researchers have yet to discover risk factors for autoimmune oophoritis, but this is a field of study that needs more investigation.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37500976/" target="_blank" rel="noopener noreferrer">A Systematic Review of Autoimmune Oophoritis Therapies</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35585293/" target="_blank" rel="noopener noreferrer">P450 Side-Chain Cleavage Enzyme (P450-SCC) Is an Ovarian Autoantigen in a Mouse Model for Autoimmune Oophoritis</a> (2022)</li>
<li><a href="https://journals.lww.com/md-journal/Fulltext/2022/12230/A_review_of_autoimmunity_and_immune_profiles_in.124.aspx" target="_blank" rel="noopener noreferrer">A review of autoimmunity and immune profiles in patients with primary ovarian insufficiency</a> (2022)</li>
<li><a href="https://www.frontiersin.org/articles/10.3389/fcell.2022.713650/full" target="_blank" rel="noopener noreferrer">The Role of T Cells in Ovarian Physiology and Infertility</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneOophoritis;