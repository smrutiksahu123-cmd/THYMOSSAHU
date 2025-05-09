import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PolyarteritisNodosa: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Polyarteritis nodosa";
  const image = "/img/diseases/polyarteritis-nodosa.png";
  const description = `A systemic blood vessel disease characterized by inflammation of small and medium-sized arteries which prevents their transport of oxygen and food to organs.`;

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
            <p>Fever, weight loss, loss of appetite, abdominal, joint, muscle, and/ or chest pain, shortness of breath, fatigue, and malaise. Ulcers and skin sores are also symptoms, along with polyneuropathy, palpable nodules along medium-sized arteries, high blood pressure, kidney function damage, and blood in stool.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>M
icroaneurysm formation, aneurysmal rupture with hemorrhage, thrombosis, organ ischemia, organ infarction, and polyneuropathy.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Increased incidence of PAN has been observed following
hepatitis B
infection.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.sciencedirect.com/science/article/pii/S0190962221020211?casa_token=nBjmvlHO4GwAAAAA:ZohNgM2rIirXq1P4f19nbHxRxUsHR17Lmnke88qEViVAt2kSH7PIut10NqpNRwl-5f4dFfhAdSQ" target="_blank" rel="noopener noreferrer">Efficacy and safety of treatments in cutaneous polyarteritis nodosa: A French observational retrospective study</a> (2022)</li>
<li><a href="https://link.springer.com/article/10.1007/s11926-021-00983-2" target="_blank" rel="noopener noreferrer">Clinical approach to diagnosis and therapy of polyarteritis nodosa</a> (2021)</li>
<li><a href="https://acrjournals.onlinelibrary.wiley.com/doi/full/10.1002/art.41776?casa_token=ff-36OoWMi8AAAAA%3ANKBAmrdOaao_l6nJ0RR6r338llGm6tiqswsm9QjS-8jOb7uE3aJwf9Wis_TBPwJwAjDwKimq84IsBlxd" target="_blank" rel="noopener noreferrer">2021 American College of Rheumatology/Vasculitits foundation guideline for the management of polyarteritis nodosa</a> (2021)</li>
<li><a href="https://acrjournals.onlinelibrary.wiley.com/doi/abs/10.1002/art.41549?casa_token=wXIUMn1fJekAAAAA:je8C8n7E5pUhlkM6kPUQ6LyJL-vTEEQqcS05O3tvBelBo3okFbb-lFAB5un4Hgoiuzv6UfE_jYSoynEf" target="_blank" rel="noopener noreferrer">Sequence-based screening of patients with idiopathic polyarteritis nodosa, granulomatosis with polyangiitis, and microscopic polyangiitis for deleterious genetic variants in ADA2</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PolyarteritisNodosa;