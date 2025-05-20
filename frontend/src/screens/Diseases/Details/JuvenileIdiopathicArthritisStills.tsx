import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const JuvenileIdiopathicArthritisStills: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Juvenile idiopathic arthritis / adult-onset Still’s disease";
  const image = "/img/diseases/juvenile-idiopathic-arthritis-stills.png";
  const description = `JIA
In JIA, autoantibodies target healthy joint cells and tissues. Formerly known as juvenile rheumatoid arthritis,
JIA is a diagnosis that covers all forms of arthritis in individuals under 16 that last more than 6 weeks and whose origin is unknown
.
Adult-onset Still’s Disease
When diagnosed in adults, JIA is more commonly called adult-onset Still’s disease. Some people only experience one episode of Still’s disease, but for others, it can cause chronic progressive illness. The cause of Still’s disease is unknown, though several different treatments are available to help manage symptoms. As symptoms, progression, and severity differ widely amongst individuals with Still’s, the disease can be challenging to diagnose and treat.`;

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
            <p>JIA
Joint pain, swelling, stiffness, fevers, swollen lymph nodes, and rashes (particularly on the torso of the body).
Adult-onset Still’s Disease
Joint pain, recurrent high fevers, skin rash, muscle pain, and sore throat.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>JIA
Eye inflammation (uveitis) can arise if left untreated, such as cataracts, glaucoma, and blindness, growth and bone development can be affected both by the condition itself and certain medications (mainly corticosteroids) used to treat the condition,
psoriasis
,
Hashimoto’s thyroiditis
,
Crohn’s disease
,
ulcerative colitis
, diabetes mellitus.
Adult-onset Still’s Disease
Chronic organ and joint inflammation leads to most complications including joint destruction, heart inflammation, excess fluid around the lungs, and macrophage activation syndrome.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>JIA
Girls tend to be more than
twice as likely
as boys to develop JIA. Further
studies
have shown that
children aged 2-4 and 6-12 are at the highest risk of developing JIA.
Studies
have found that exposure to cigarette smoke puts children at further risk of developing JIA.
Adult-onset Still’s Disease
There are two peaks of age ranges when developing adult Still’s disease is most common,
15-25 years and 36-46 years
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/31379214/" target="_blank" rel="noopener noreferrer">Biologics first: evidence reshaping Still’s disease treatment</a> (2025)</li>
<li><a href="https://academic.oup.com/rheumatology/article/61/10/4124/6515304" target="_blank" rel="noopener noreferrer">Disparities in the prevalence of clinical features between systemic juvenile idiopathic arthritis and adult-onset Still’s disease</a> (2022)</li>
<li><a href="https://www.magonlinelibrary.com/doi/abs/10.12968/bjha.2022.16.6.274" target="_blank" rel="noopener noreferrer">Rare health conditions 59: arthritis, palindromic rheumatism, Felty’s syndrome, adult-onset Still’s disease</a> (2022)</li>
<li><a href="https://www.mdpi.com/1422-0067/22/23/13038" target="_blank" rel="noopener noreferrer">An update on the pathogenic role of neutrophils in systemic juvenile idiopathic arthritis and adult-onset Still’s disease</a> (2021)</li>
<li><a href="https://www.researchgate.net/profile/Sanchayan-Thanancheyan/publication/354609000_Macrophage_activation_syndrome_-_A_physician's_nightmare_A_case_report_on_life_threatening_complication_of_adult-onset_Still's_disease/links/61462c71519a1a381f6c1056/Macrophage-activation-syndrome-A-physicians-nightmare-A-case-report-on-life-threatening-complication-of-adult-onset-Stills-disease.pdf?_sg%5B0%5D=started_experiment_milestone&origin=journalDetail&_rtd=e30%3D" target="_blank" rel="noopener noreferrer">Macrophage activation syndrome– A physician’s nightmare: A case report on life threatening complication of adult-onset Still’s disease</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default JuvenileIdiopathicArthritisStills;