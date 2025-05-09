import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const MucousMembranePemphigoid: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Mucous membrane pemphigoid / ocular cicatricial pemphigoid";
  const image = "/img/diseases/mucous-membrane-pemphigoid.png";
  const description = `Mucous Membrane Pemphigoid (MMP)
is a rare, chronic autoimmune disorder that primarily affects mucous membranes, leading to blistering, inflammation, and potential scarring. Unlike
Bullous Pemphigoid
, which primarily involves the skin, MMP predominantly affects the soft tissues of the mouth, eyes, nose, throat, and genitals. The disease is caused by autoantibodies targeting proteins within the basement membrane, resulting in subepithelial blister formation.
A subset of MMP called
ocular cicatricial pemphigoid (OCP)
, that causes scarring of the conjunctiva (the inside lining) of the eyes. If left untreated, it can lead to vision loss and permanent eyelid and corneal damage.
Benign Mucosal Pemphigoid (BMP)
is an outdated term previously used to describe mild, non-scarring cases of MMP. However, “benign” is misleading because even mild cases can progress and cause significant complications. Today, BMP is generally included under MMP, focusing on non-ocular involvement.`;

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
            <p>Symptoms vary depending on the mucosal sites affected but can include:
Oral involvement:
Painful blisters, erosions, and ulcers in the mouth, making eating and speaking difficult.
Ocular involvement (OCP):
Chronic eye inflammation that can lead to scarring, vision loss, and blindness if untreated.
Nasal involvement:
Chronic nasal crusting, nosebleeds, and airway obstruction.
Pharyngeal and laryngeal involvement:
Hoarseness, difficulty swallowing, and airway compromise in severe cases.
Genital involvement:
Painful erosions and scarring affecting the vulva, vagina, or penis.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>MMP can occur alongside other autoimmune diseases, including:
Thyroid disease (
Graves’ disease
,
Hashimoto’s thyroiditis
)
Rheumatoid arthritis
Systemic lupus erythematosus
(SLE)
Inflammatory bowel disease (
Crohn’s disease
,
ulcerative colitis
)
Type 1 diabetes
Autoimmune blistering diseases (e.g.,
Bullous Pemphigoid
,
Pemphigus Vulgaris
)
OCP:
Dry eye syndrome and
alopecia areata
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>MMP is a rare condition, with an estimated incidence of 1 to 5 cases per million people per year. The true prevalence may be higher due to underdiagnosis, especially in cases with mild symptoms or misdiagnosis as other mucosal disorders.
Age:
Most commonly diagnosed in adults over 60, though it can occur at any age.
Gender:
Studies suggest a female predominance, with a 2:1 female-to-male ratio.
Genetics:
Certain HLA gene variants have been linked to a higher risk of developing MMP, suggesting a genetic predisposition
Geographic Distribution:
Cases have been reported worldwide, with no clear ethnic or geographic predisposition.
Comorbidity:
MMP is strongly associated with other autoimmune diseases, indicating those with thyroid disease (Graves’ disease, Hashimoto’s thyroiditis), rheumatoid arthritis, or lupus may be at a slightly increased risk.
OCP:
Being
female
,
60
years and older, and using certain
medications
have been associated with the development of OCP.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11707400/" target="_blank" rel="noopener noreferrer">Mucosal immune response in biology, disease prevention and treatment</a> (2025)</li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11791429/" target="_blank" rel="noopener noreferrer">Meeting Report on “10th Anniversary Symposium on Inflammatory Skin Disease”</a> (2024)</li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11695399/" target="_blank" rel="noopener noreferrer">Evaluation of link between COVID-19 adjacent spike in hydroxychloroquine use and increased reports of pemphigus: a disproportionality analysis of the FDA Adverse Event Reporting System</a> (2024)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S2451993623000099" target="_blank" rel="noopener noreferrer">Implantation of XEN gel stent in a patient with ocular cicatricial pemphigoid</a> (2023)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S0008418222003623?casa_token=hTN07iuebxoAAAAA:lgFGX78cNR5vfLl0cCUBduzT0xvvoj06ryFdRaen9IhPhf0D7BMJbmKfGwS6sH5C9G_oWqukSw0" target="_blank" rel="noopener noreferrer">Elevated serum BAFF in patients with ocular cicatricial pemphigoid</a> (2022)</li>
<li><a href="https://journals.sagepub.com/doi/full/10.1177/1120672120964756?casa_token=rh0dNT9bkhoAAAAA%3ADNToT4IqpBNesGWYbbSRZl1_k1d_tbjIYB1-Ofmmf4VUWyybH1Ywkur4SFOUG8zUbTgQ_NK5JQzIrQ" target="_blank" rel="noopener noreferrer">A novel case of ocular cicatricial pemphigoid induced by levamisole-adulterated cocaine</a> (2021)</li>
<li><a href="https://www.spandidos-publications.com/10.3892/etm.2020.8972" target="_blank" rel="noopener noreferrer">Ocular cicatricial pemphigoid</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MucousMembranePemphigoid;