import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const LupusNephritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Lupus nephritis";
  const image = "/img/diseases/lupus-nephritis.png";
  const description = `LN is a type of kidney disease caused by
Systemic Lupus Erythematosus (SLE)
. Autoantibodies attack structures in the kidneys that filter out waste leading to impaired kidney function and potentially kidney failure.`;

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
            <p>Common symptoms include joint pain or swelling, muscle pain, fever, red rash on the face, blood in urine, foamy urine, high blood pressure, high levels of creatine (waste product) in the blood, weight gain, and fatigue.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic Lupus Erythematosus (SLE)
, renal disease, acute renal failure, hypertension, atherosclerosis, dyslipidemia,
autoimmune hemolytic anemia
, osteoporosis, hyperkalemia, metabolic acidosis, and
antiphospholipid syndrome
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Males with SLE are
more likely to develop LN
compared to females with SLE. Severity is greater in
children and adolescents
. Severity can be greater in
African Americans and in Hispanics
than Caucasians. If you have family members with LN, you are at a higher risk of having LN.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.sciencedirect.com/science/article/pii/S0085253821008620" target="_blank" rel="noopener noreferrer">A secondary analysis of the belimymab international study in lupus nephritis trial examined the effected of belimumab on kidney outcomes and preservation of kidney function in patients with lupus nephritis</a> (2022)</li>
<li><a href="https://academic.oup.com/rheumatology/article/59/Supplement_5/v39/6024733" target="_blank" rel="noopener noreferrer">Lupus nephritis: clinical presentations and outcomes in the 21st century</a> (2020)</li>
<li><a href="https://www.nature.com/articles/s41572-019-0141-9" target="_blank" rel="noopener noreferrer">Lupus nephritis</a> (2020)</li>
<li><a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2001180" target="_blank" rel="noopener noreferrer">Two-year, randomized, controlled trial of belimumab in Lupus Nephritis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LupusNephritis;