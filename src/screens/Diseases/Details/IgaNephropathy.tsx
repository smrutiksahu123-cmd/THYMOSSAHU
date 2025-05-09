import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const IgaNephropathy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "IgA nephropathy";
  const image = "/img/diseases/iga-nephropathy.png";
  const description = `Occurs when immunoglobulin A (IgA) antibodies build up in the kidneys, causing inflammation that hinders the ability of the kidneys to filter waste from the blood.`;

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
            <p>Darker colored urine, urine with blood, upper respiratory/other infection, foamy urine, pain in one or both sides of your back beneath the ribs, swelling of the feet or hands, and high blood pressure.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>High blood pressure, high cholesterol, acute kidney failure, chronic kidney disease, or nephrotic syndrome (a kidney disorder that causes your body to pass too much protein in your urine).</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Males have been found to be affected at least
twice as often
as females.
Caucasians and Asians
have a higher risk than
African Americans.
Age of highest incidence is between late teens and late 30s. A
family history
of IgA is associated with 10% of reported cases.</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>Claire’s Story: Gender Bias & The Long Road to Diagnosis</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://link.springer.com/article/10.1007/s00467-021-05316-0" target="_blank" rel="noopener noreferrer">Efficacy and safety of angiotensin-converting enzyme inhibitors or angiotensin receptor blockers for IgA nephropathy in children</a> (2022)</li>
<li><a href="http://www.annalsofrscb.ro/index.php/journal/article/view/6681" target="_blank" rel="noopener noreferrer">Circulating microrna (148b and 150) as potential biomarker in IgA nephropathy and lupus nephritis</a> (2021)</li>
<li><a href="https://publications.aap.org/pediatrics/article/148/4/e2021051332/183291/IgA-Nephropathy-as-the-Initial-Presentation-of" target="_blank" rel="noopener noreferrer">IgA nephropathy as the initial presentation of celiac disease in an adolescent</a> (2021)</li>
<li><a href="http://www.annalsofrscb.ro/index.php/journal/article/view/6682" target="_blank" rel="noopener noreferrer">Role of IL-6 and IL-10 in IgA nephropathy and lupus nephritis</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default IgaNephropathy;