import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const DermatitisHerpetiformis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Dermatitis herpetiformis";
  const image = "/img/diseases/dermatitis-herpetiformis.png";
  const description = `Chronic skin rashes of bumps and blisters. The cause remains unknown, but genetics, gluten sensitivity, and other autoimmune diseases are believed to play a role. Some suspect that this is caused by deposits of immunoglobulin A (IgA) in the skin, which triggers additional immunologic reactions that form lesions. Typically DH is regarded as a manifestation of celiac disease, but less than 20% will have any of the other symptoms of celiac disease.`;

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
            <p>Off-and-on skin rashes, blisters, skin darkening or bumps, itching, and redness may be apparent, particularly along the elbows, knees, buttocks, and scalp. Tooth enamel can also develop horizontal grooves or discoloration in patients that also have celiac disease.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>DH can present as a skin manifestation of celiac disease. It is mostly seen in adult patients with celiac disease, with the average onset occurring between 30-40 years of age. It resolves itself with the removal of gluten from the diet, and typically only flares upon gluten ingestion. It is rare in children, so any rashes are typically ascribed (correctly) to a different cause. This
article
, published in the peer-reviewed journal
Nutrients
, details a review of skin conditions seen in children with celiac disease, including DH.
Other coexisting diseases and conditions include
linear IgA disease
, pemphigoid, eczema, hyperthyroidism, and scabies.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Those between
15-40
years of age;
Northern European heritage
;
hypothyroidism
or
family members with either DH
or
celiac disease
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/35369614/" target="_blank" rel="noopener noreferrer">Etiopathogenesis of dermatitis herpetiformis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35328331/" target="_blank" rel="noopener noreferrer">Antibody Responses to Transglutaminase 3 in Dermatitis Herpetiformis: Lessons from Celiac Disease</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35393627/" target="_blank" rel="noopener noreferrer">Sex-differences in Gluten-free Dietary Adherence and Clinical Symptoms in Patients with Long-term Treated Dermatitis Herpetiformis</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37378421/" target="_blank" rel="noopener noreferrer">Risk of vascular diseases in patients with dermatitis herpetiformis and coeliac disease: a long-term cohort study</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DermatitisHerpetiformis;