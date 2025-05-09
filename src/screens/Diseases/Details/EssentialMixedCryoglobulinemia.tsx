import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const EssentialMixedCryoglobulinemia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Essential mixed cryoglobulinemia";
  const image = "/img/diseases/essential-mixed-cryoglobulinemia.png";
  const description = `Essential mixed cryoglobulinemia is a rare immune-mediated/autoimmune condition that features cryoglobulins, which are abnormal proteins in the blood that clump together at temperatures below 98.6 degrees Fahrenheit. The clumping of these proteins can restrict blood flow to the body’s joints, muscles, and organs, which can cause vasculitis (inflammation of the blood vessels). The body’s smaller blood vessels are more typically affected, but larger blood vessels can also be involved.`;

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
            <p>Joint pain/inflammation, skin lesion, weakness, purpura/orthostatic purpura (purple-colored spots and patches that occur on the skin and in mucus membranes, including the lining of the mouth), petechiae (tiny round brown-purple spots due to bleeding under the skin), ecchymoses (a discoloration of the skin resulting from bleeding underneath, typically caused by bruising), sores, hives, necrosis of the fingers and toes (death of cells or tissues), arthralgia (joint stiffness), mild-to-severe itching, mild-to-severe pain, abdominal pain, muscle weakness, myalgia (muscle aches and pains), abnormal enlargement of the lymph nodes, abnormal enlargement of the liver and/or spleen, as well as dry mouth and dry eyes.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Chronic infection with hepatitis C, peripheral neuropathy, membranoproliferative glomerulonephritis type I, lung disease,
autoimmune thyroiditis
, hyperthyroidism, thyroid cancer, type 2 diabetes, B-cell lymphomas, hepatocellular carcinoma,
Sjogren’s syndrome
,
rheumatoid arthritis
,
autoimmune hepatitis
(specifically chronic infection with Hepatitis C),
systemic lupus erythematosus
, Waldenstrom’s macroglobulinemia, multiple myeloma, hemolytic uremic syndrome,
antiphospholipid syndrome
,
polyarteritis nodosa
, and
Raynaud’s phenomenon
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Injection drug use
, exposure to tainted blood products, and unprotected sexual intercourse are risk factors.
Females tend to be affected three times more frequently
than males; those who are around age
60
are also more commonly affected.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/31969220/" target="_blank" rel="noopener noreferrer">Rheumatoid factor-producing CD21low anergic clonal B-cells in essential mixed cryoglobulinaemia: a model for autoantigen-driven pathogenesis of infectious and non-infectious cryoglobulinaemias</a> (2020)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37483620/" target="_blank" rel="noopener noreferrer">Risk factors for relapse in non-infectious cryoglobulinemic vasculitis, including type I cryoglobulinemia: a systematic review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36795264/" target="_blank" rel="noopener noreferrer">COVID-19 and Mixed Cryoglobulinemia Syndrome: Long-Term Survey Study on the Prevalence and Outcome, Vaccine Safety, and Immunogenicity</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35001403/" target="_blank" rel="noopener noreferrer">Transforming mutations in the development of pathogenic B cell clones and autoantibodies</a> (2022)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EssentialMixedCryoglobulinemia;