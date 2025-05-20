import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const FibrosingAlveolitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Fibrosing alveolitis / idiopathic pulmonary fibrosis";
  const image = "/img/diseases/fibrosing-alveolitis.png";
  const description = `Also known as idiopathic pulmonary fibrosis (IPF), fibrosing alveolitis is a condition characterized by respiratory issues and scarring or thickening of the lungs over time. Specifically, the condition affects the alveoli and interstitium of the lungs which facilitate gas exchange by making oxygen usable and expelling carbon dioxide. It can occur independently or in association with another illness. While the cause of this condition is unknown, it is thought that the immune system and/or the lungs may be responding to an unknown injury or substance.`;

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
            <p>Dyspnea on exertion (the sensation of running out of air and not being able to breathe fast or deeply enough during physical activity), coughing, fatigue, unintentional weight loss, arthralgia (joint pain), and finger clubbing (abnormal, rounded shape of the nail bed).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Rheumatoid arthritis
, partial heart failure, and bronchogenic carcinoma.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Stu
dies
have found that the risk of developing this condition increases dramatically with age. However, it can still develop at any age. Typically the symptoms will be present for about 3 years before the diagnosis of fibrosing alveolitis occurs. There have been
findings
that support the idea of equal incidence between the sexes and others that report males being at a slightly higher risk. Still, other
studies
have found that if there is also a connective tissue condition at play, females seem to be more likely to also express fibrosing alveolitis. Some
studies
have shown that those living in industrial areas tend to be more commonly affected by the condition. Individuals with fibrosing alveolitis have often been noted as having experienced a viral infection prior to the condition’s onset, which leads some
experts
to suspect viral illnesses as a potential trigger.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34813355/" target="_blank" rel="noopener noreferrer">Pathogenic Mechanisms Underlying Idiopathic Pulmonary Fibrosis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34998839/" target="_blank" rel="noopener noreferrer">Molecular pathways and role of epigenetics in the idiopathic pulmonary fibrosis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36622818/" target="_blank" rel="noopener noreferrer">The Genetic Landscape of Familial Pulmonary Fibrosis</a> (2023)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10037483/" target="_blank" rel="noopener noreferrer">Viral Infection, Pulmonary Fibrosis, and Long COVID</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37538379/" target="_blank" rel="noopener noreferrer">Mitochondrial quality control in lung diseases: current research and future directions</a> (2023)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/resp.14565" target="_blank" rel="noopener noreferrer">Where you live matters: Roadways, air pollution and lung function in patients with idiopathic pulmonary fibrosis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FibrosingAlveolitis;