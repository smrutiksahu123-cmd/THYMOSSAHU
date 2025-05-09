import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PolymyalgiaRheumatica: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Polymyalgia rheumatica";
  const image = "/img/diseases/polymyalgia-rheumatica.png";
  const description = `Characterized by muscle pain and stiffness in the neck, shoulders, and hips, equally affecting both sides of the body.  The pain and discomfort are normally so great that it interferes with normal day-to-day activities. PR may appear overnight, or more gradually, and may last up to several years.`;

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
            <p>Stiffness
after resting, aches and pains in the shoulders, neck, upper arms, buttock, hips or thighs, as well as limited range of motion in the areas that are affected, pain and stiffness in wrists, elbows, or knees, fever, weakness, weight loss, fatigue, malaise, loss of appetite and depression.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Giant cell arteritis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Age
70 – 80
.
Females
are two to three times more likely to have the condition than males; being
Scandinavian or related;
certain genes.
Environmental factors
such as a change in season, or viral illness can be triggers.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/joim.13525" target="_blank" rel="noopener noreferrer">An update on polymyalgia rheumatica</a> (2022)</li>
<li><a href="https://jamanetwork.com/journals/jama/article-abstract/2796378?casa_token=fQG679VSN8AAAAAA:kuVa0ZE24ewGDT3_l1H-zL_0RZHCzRIap-L79Zq2FuJsNEcMQJgAE_lQjw-hPsg9fDnYcu3QUXg" target="_blank" rel="noopener noreferrer">Effect of tocilizumab on disease activity in patients with active polymyalgia rheumatica receiving glucocorticoid therapy</a> (2022)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S0049017220302043" target="_blank" rel="noopener noreferrer">Incidence and prevalence of giant cell artertitis and polymyalgia rheumatica: A systematic literature review</a> (2020)</li>
<li><a href="https://www.nature.com/articles/s41584-020-0458-5" target="_blank" rel="noopener noreferrer">Monitoring and long-term management of giant cell arteritis and polymyalgia rheumatica</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PolymyalgiaRheumatica;