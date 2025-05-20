import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const LinearIgadisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Linear IgA disease";
  const image = "/img/diseases/linear-igadisease.png";
  const description = `Also known as linear IgA bullous dermatosis or chronic bullous disease of childhood, LAD causes blisters on the skin and mucous membranes. Typically, the skin blisters form in a line, and a corresponding line of IgA antibodies is found below the epidermis during skin biopsies.`;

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
            <p>Blistery rashes along the anogenital area and lower abdomen in children before puberty, and along the trunk and extensor surface of the limbs in adults, itching, blisters and ulcers on lips and inside of mouths, eye irritation and dryness, light sensitivity, blurred vision, corneal scarring, and potentially blindness.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Inflammatory bowel disease, lymphoma, hematological conditions, rheumatological diseases, and toxic epidermal necrolysis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Children of preschool age
and children in
developing countries
are more frequently afflicted. In some cases, the condition’s onset is associated with exposure to a drug such as
diclofenac
,
captopril
,
amiodarone
, or to toxic substances such as
sodium hypochlorite
(household bleach).</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://link.springer.com/article/10.1186/s12903-023-03250-1" target="_blank" rel="noopener noreferrer">An unusal case of linear IgA disease affecting only the oral gingiva: a case report</a> (2023)</li>
<li><a href="https://www.mdpi.com/1648-9144/57/8/818" target="_blank" rel="noopener noreferrer">Updates in the diagnosis and management of Linear IgA disease: A systematic review</a> (2021)</li>
<li><a href="https://jamanetwork.com/journals/jamadermatology/article-abstract/2781366" target="_blank" rel="noopener noreferrer">History, diagnosis, pathogenesis, and nomenclature in the sublamina densa-type linear IgA disease</a> (2021)</li>
<li><a href="https://flore.unifi.it/handle/2158/1194196" target="_blank" rel="noopener noreferrer">Autoantibody profile of a cohort of 54 italian patients with linear IgA bullous dermatosis: LAD-1 denoted as a major auto-antigen of the lamina lucida subtype</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LinearIgadisease;