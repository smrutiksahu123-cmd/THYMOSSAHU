import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneHypophysitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune hypophysitis / lymphocytic hypophysitis";
  const image = "/img/diseases/autoimmune-hypophysitis.png";
  const description = `Also known as lymphocytic hypophysitis, this disease is characterized by chronic inflammation of the pituitary gland resulting in a reduction of several pituitary hormones related to various metabolic functions.`;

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
            <p>Headache, absence of menstruation in females, sexual dysfunction in males, visual disturbances, and diplopia.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Diabetes insipidus,
Hashimoto’s thyroiditis
, and
Addison’s disease
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Research states that
females are 3 times more likely
to get autoimmune hypophysitis than males. The condition also is more likely to occur during the
third trimester of pregnancy or early postpartum period
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35525821/" target="_blank" rel="noopener noreferrer">The novel concept of “Onco-Immuno-Endocrinology” led to the discovery of new clinical entity “paraneoplastic autoimmune hypophysitis”</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37045779/" target="_blank" rel="noopener noreferrer">Paraneoplastic autoimmune hypophysitis: a novel form of paraneoplastic endocrine syndrome</a> (2023)</li>
<li><a href="https://watermark.silverchair.com/dgab839.pdf?token=AQECAHi208BE49Ooan9kkhW_Ercy7Dm3ZL_9Cf3qfKAc485ysgAAA1MwggNPBgkqhkiG9w0BBwagggNAMIIDPAIBADCCAzUGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMI7P6ElVeG8p0HbTgAgEQgIIDBk8xi8cFAkYZMlrqjtgLq52E7zQaujAqF4msS0hwFcrPLtHFXINY9FPFbPQlsXOXKoenYiOoZHFK8apUwcYNkg8J8RH3j4PyJ-n4U1GLWZdoOCY9AAVU267OfnT29oX1BqxKYr4kLcBmCRkZK6I174hphJXHBZ08yyJj_mV3Bl4uN6Vwf7VbCcP-cN_gVo45CEHyVxt3C9riLkow5c6hf6ld63pTCF03cMNAIffKD2_smZIC90kK03sq1t4llnKIHhUYU0f1p-VWLVNYl9pmjwq3k6oWud5VRiL784duXxVLjSdBKJMtfK5TDvvFFYaGxJ3P9bNVW8NySzTWIc7cElaYfJAsuNA8dXAmLV66naz0a9M4_FFLvLZTR97UCe-0Ge4oYskglBYUdz4FswDntBsgh-yr3hY9Dcb0MCRp1SOtVvg09D3n3KsEwCl05BxChDAZCsbCR5neXV3GaGwm_N2EdbshRxJTJ5ZkV1sxxa4GcJfUcLoEw3aKgwNlivx7_78MVceOoD1B86NM3bcrybxHIpqvzRk92Vssi-H3T14eDBc44r96G55tN4ZNqMhWokbPOPI0Ct5SIturqLZqzoTDmDd-4_VgpnkRKs9QMmi6KMN_DfSU6irx4emKqe7Qqpl6VUR22MWK4HSr4iyq8amKH57YPzGRz7fY7yO6GXbhNTYavyU30mYuRxB-l1EQwSoxyFqwIXTbKNK65I2hkB9e7RUw_8dhmcuIvC3TbJFleEP27HEnoVEJblOcKGH5jFgcohv0Ds0hy3e3AQODcwoW_HJXE-soIz8d_7I0KmR_8jDxQ9LmIDzZQvO2_OqAt-_meqowRMy3LnkPChndTuDPoSJKfXRiu_XOnGlJGcReHk061j0MYw7gU1WiO1FxydL08gcm9QBdkEbyf8korZIv2v4YF73Jgx5dCjqiKZDx3Ffzmc2h2-5BCbaxZXmRmkFnq-kJJ6OMJCZJCFI7tFYDBWCYcbaBJ3clOj0xr0-Gdfdid2pGijRzY1w3JR5YoNylZRnjZA" target="_blank" rel="noopener noreferrer">Outcomes of Initial Management Strategies in Patients With Autoimmune Lymphocytic Hypophysitis: A Systematic Review and Meta-analysis</a> (2022)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9338115/" target="_blank" rel="noopener noreferrer">IgG4-related hypophysitis: a retrospective cohort study</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneHypophysitis;