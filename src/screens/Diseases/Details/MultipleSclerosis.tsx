import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const MultipleSclerosis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Multiple sclerosis";
  const image = "/img/diseases/multiple-sclerosis.png";
  const description = `A neurological disease that is thought to be triggered by environmental factors in individuals with genetic susceptibility.
MS causes immune attacks on the axons and myelin in the CNS that cover nerve fibers
, which causes permanent communication problems between your brain and the rest of your body.`;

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
            <p>Muscle weakness or numbness, difficulties with balance, paralysis, paresthesia, pain, Lhermitte’s sign (electric-shock sensations that occur when bending the neck forward), sexual dysfunction, migraines, blurred or complete loss of vision, red-green color distortion, speech impediments, dizziness, hearing loss, cognitive impairments, and depression.
Individuals with MS can experience a broad range of symptoms that are dependent on the amount and type of nerve damage that occurs. In fact, most people with MS will likely only experience a few of the known symptoms. Relapsing-remitting cycles of MS progression are not uncommon with relapses developing over days or weeks and remission that last months or years.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Depression, anxiety, bipolar disorder, cardiovascular diseases, diabetes, thyroid disease, hypertension, chronic obstructive pulmonary disease, sleep disorders (sleep-related breathing disorder, insomnia, and restless legs syndrome), hypercholesterolemia, and inflammatory bowel disease, and
dietary intolerances/sensitivities
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females
and those of
caucasian or Northern European descent
between the ages of
20 and 40
years old are at the highest risk of developing MS. If you have family members with MS, you are at a higher risk of developing MS, too
.
Viral infections (including Epstein-Barr)
have been linked to MS. Having autoimmune diseases such as thyroid disease, pernicious anemia,
psoriasis
,
type 1 diabetes
, or inflammatory bowel disease increase one’s odds of developing MS.</p>
        </section>

<section className="disease-section" key="For Healthcare Providers (CE credit)">
            <h2>For Healthcare Providers (CE credit)</h2>
            <p>Developing Advanced Strategies to Promote Health Equity in Multiple Sclerosis Care
In this live webinar MS experts will discuss:
Practical approaches to identify social determinants of health and provide pathways to optimal care
Integration of the latest clinical evidence on disease-modifying therapies and patient-specific factors into personalized care plan
Strategies to improve equitable care through overcoming barriers in treatment initiation, management, and access
Engagement of providers and patients in shared decision-making to address unique patient needs, preferences, and goals
This webinar is delivered by
PRIME Education
in partnership with
ACTRIMS
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/38165332/" target="_blank" rel="noopener noreferrer">Geographic Disparities in Access to Neurologists and Multiple Sclerosis Care in the United States</a> (2024)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/38162670/" target="_blank" rel="noopener noreferrer">Bioavailable central nervous system disease-modifying therapies for multiple sclerosis</a> (2023)</li>
<li><a href="https://jamanetwork.com/journals/jama/article-abstract/2776694?casa_token=E8bnnalH6ZgAAAAA:nW-ph_2T-TT0y7GnHcGW66oBGvhaalhPk9pHUw7doiAOihWExwiF24Sry-yZLfchmnPQUBoy0oA" target="_blank" rel="noopener noreferrer">Diagnosis and treatment of multiple sclerosis: A review</a> (2021)</li>
<li><a href="https://www.thelancet.com/article/S1474-4422(21)00095-8/fulltext" target="_blank" rel="noopener noreferrer">2021 MAGNIMS-CMSC-NAIMS consensus recommendations on the use of MRI in patients with multiple sclerosis</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S0002934320306021?casa_token=GWz1ZVG3IHMAAAAA:J0pVIiXcgZFuNaHqIwfPAV9JWecujbUbD-LlDMcDo2GFexUJvVm7rLWAQcEton7UaVZXsblXdD0" target="_blank" rel="noopener noreferrer">Treatment of multiple sclerosis: A review</a> (2020)</li>
<li><a href="https://journals.sagepub.com/doi/full/10.1177/1352458520970841" target="_blank" rel="noopener noreferrer">Rising prevalence of multiple sclerosis worldwide: Insights from the Atlas of MS, third edition</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MultipleSclerosis;