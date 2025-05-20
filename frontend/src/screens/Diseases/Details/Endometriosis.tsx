import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Endometriosis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Endometriosis";
  const image = "/img/diseases/endometriosis.png";
  const description = `Endometriosis is a condition in which tissue similar to the lining of the uterus (endometrium-like tissue) grows outside the uterus, affecting the ovaries, fallopian tubes, and surrounding pelvic structures. This misplaced tissue responds to hormonal changes, leading to chronic inflammation, pain, and scarring. While endometriosis has not been classified as an autoimmune condition, its inflammatory nature appears to contribute to immune system imbalances and has been linked to an increased risk of autoimmune diseases.`;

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
            <p>Excessive menstrual cramps, pain during sexual intercourse, abnormal or heavy menstrual flow, infertility, painful urination or bowel movements during menstrual periods, and chronic pain in the lower back and pelvis.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Fibroids, pelvic inflammatory disease,
interstitial cystitis
, irritable bowel syndrome, ovarian cancer, and endometrial cancer.
Studies
have also shown that having endometriosis may increase the risk of also having autoimmune diseases such as
SLE
,
Sjogren’s syndrome
,
rheumatoid arthritis
, autoimmune thyroid disorder,
celiac disease
,
multiple sclerosis
, inflammatory bowel disease (
Crohn’s disease
and
ulcerative colitis
), and
Addison’s disease
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Endometriosis typically affects females who are of
reproductive age
(18-45). A positive
family history
of the disease is another risk factor.
Stu
dies
have found that females are also more likely to develop endometriosis if they start their period at an earlier age or if they have shorter menstrual cycles.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36914876/" target="_blank" rel="noopener noreferrer">The genetic basis of endometriosis and comorbidity with other pain and inflammatory conditions</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35915351/" target="_blank" rel="noopener noreferrer">Endometriosis and Systemic Lupus Erythematosus: Systematic Review and Meta-analysis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35377041/" target="_blank" rel="noopener noreferrer">The risk of endometriosis by early menarche is recently increased: a meta-analysis of literature published from 2000 to 2020</a> (2000)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37255083/" target="_blank" rel="noopener noreferrer">Is there an association between endometriosis and thyroid autoimmunity?</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36918125/" target="_blank" rel="noopener noreferrer">Polychlorinated biphenyls and the risk of endometriosis: Systematic review and meta-analysis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36138433/" target="_blank" rel="noopener noreferrer">Food groups and nutrients consumption and risk of endometriosis: a systematic review and meta-analysis of observational studies</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Endometriosis;