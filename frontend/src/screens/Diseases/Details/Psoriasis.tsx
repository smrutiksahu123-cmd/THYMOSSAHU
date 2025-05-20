import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Psoriasis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Psoriasis";
  const image = "/img/diseases/psoriasis.png";
  const description = `A skin disease that causes red, itchy, or scaly patches, usually on the knees, elbows, trunk, and scalp, occurring in cycles of flare-ups that may last for weeks or months before subsiding.`;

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
            <p>Red patches of skin covered with thick, silvery scales, spots of scaling that are smaller (tend to see this in children), dry/cracked skin prone to bleeding, itching or burning skin, sore patches of skin, ridged/thicker nails, joint pain, plaques of varying sizes.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Having psoriasis makes individuals more susceptible to also developing
psoriatic arthritis
, eye conditions, type 2 diabetes, high blood pressure, cardiovascular disease, other autoimmune diseases, depression, metabolic syndrome, inflammatory bowel disease, and cardiovascular disease.
Recent research
shows that inflammatory bowel disease (
Crohn’s disease
and
ulcerative colitis
) may lead to the development of psoriasis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Cigarette smoking
, overeating or
metabolic disorder,
hypertension,
diabetes,
dyslipidemia
(elevation of plasma cholesterol, triglycerides (TGs), or both, or a low high density lipoprotein (HDL) cholesterol level,
air pollution
,
drug use
, and having a
family history
of psoriasis.
Additional environmental triggers may include
infections or illnesses
,
dry/cold weather
,
skin injuries
,
stress
,
heavy alcohol consumption,
medications
, and fast withdrawal of
oral/systemic corticosteroids.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://journals.sagepub.com/doi/10.1177/24755303231160683" target="_blank" rel="noopener noreferrer">Psoriasis involving special areas is associated with worse quality of life, depression, and limitations in the ability to participate in social roles and activities</a> (2023)</li>
<li><a href="https://www.dovepress.com/psoriasis-and-exercise-a-review-peer-reviewed-fulltext-article-PTT" target="_blank" rel="noopener noreferrer">Psoriasis and exercise: A review</a> (2022)</li>
<li><a href="https://www.dovepress.com/phosphodiesterase-4-inhibition-in-psoriasis-peer-reviewed-fulltext-article-PTT" target="_blank" rel="noopener noreferrer">Phosphodiesterase-4 inhibition in psoriasis</a> (2021)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/2475530320925553" target="_blank" rel="noopener noreferrer">Predictors of biologic use and satisfaction among patients with psoriasis: An Analysis and geographic visualization of the 2016 and 2017 National Psoriasis Foundation Annual Surveys</a> (2016)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Psoriasis;