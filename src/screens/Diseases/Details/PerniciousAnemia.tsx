import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PerniciousAnemia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Pernicious anemia";
  const image = "/img/diseases/pernicious-anemia.png";
  const description = `Pernicious anemia is a type of anemia caused by the body’s inability to absorb vitamin B12, leading to insufficient production of healthy red blood cells. This condition is often due to an autoimmune response that destroys intrinsic factor, a protein necessary for vitamin B12 absorption.`;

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
            <p>Anemia-related symptoms:
Fatigue, dizziness, shortness of breath, headache, pale skin, and cold hands and feet.
Vitamin B12 deficiency symptoms:
Muscle weakness, loss of reflexes, tingling and numbness in the hands and feet, balance problems, difficulty walking, and weakened bones.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Iron deficiency anemia and autoimmune endocrine disorders, such as:
Addison’s disease,
type 1 diabetes,
Graves’ disease,
vitiligo.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>A positive family history
is associated with pernicious anemia.
Surgical removal of parts of the stomach or small intestine
can also cause the disease. Other risk factors for the vitamin B12 deficiency in pernicious anemia are the use of certain
medications
, and a vegetarian diet without the use of
vitamin B12 supplements
. It is a rare condition, with an estimated prevalence of less than 1% in populations of European ancestry.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/39984701/" target="_blank" rel="noopener noreferrer">Addressing the Gaps in the Vitamin B12 Deficiency 2024 NICE Guidelines: Highlighting the Need for Better Recognition, Diagnosis, and Management of Pernicious Anaemia</a> (2024)</li>
<li><a href="https://www.mdpi.com/2072-6643/14/8/1672" target="_blank" rel="noopener noreferrer">Pernicious Anemia: The hematological presentation of a multifaceted disorder caused by cobalamin deficiency</a> (2022)</li>
<li><a href="https://journals.sagepub.com/doi/full/10.1177/17562848211038771" target="_blank" rel="noopener noreferrer">Autoimmune gastritis, with or without pernicious anemia: epidemiology, risk factors, and clinical management</a> (2021)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/abs/10.1111/jebm.12435?casa_token=HI9Z2FfXrWUAAAAA%3AsmXp-uS1HkJTuf7-nZuwEIZ6VwOsVsLhaj84QHv40muBX3pnlBnbWFj8B2w8mBDNvnVr84BucWQqdi-p" target="_blank" rel="noopener noreferrer">Pernicious anemia: Pathophysiology and diagnostic difficulties</a> (2021)</li>
<li><a href="https://www.nature.com/articles/s41467-021-24051-6" target="_blank" rel="noopener noreferrer">Genome-wide association study identifies five risk loci for pernicious anemia</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PerniciousAnemia;