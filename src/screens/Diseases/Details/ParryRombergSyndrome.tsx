import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ParryRombergSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Parry-Romberg syndrome / hemifacial atrophy / progressive facial hemiatrophy";
  const image = "/img/diseases/parry-romberg-syndrome.png";
  const description = `Characterized by slow, progressive skin and soft tissue deterioration on half of the face (typically on the left side). The atrophy of the skin and soft tissue tends to last anywhere between 2 and 10 years before reaching a point of stability. In some cases, the atrophy stops before the entire face is affected. In mild cases, the disorder will only result in cosmetic problems.`;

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
            <p>Changes in skin color, facial bone or muscle loss, facial hair turning white and falling out, sunken-in appearance of the eyes and cheeks, shifting of the mouth and nose towards one side of the face, orthodontic issues, ophthalmologic problems, seizures, migraines, episodes of severe facial pain, facial bone loss, facial muscle atrophy, and retina and optic nerve issues.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Alopecia
, hyperpigmentation,
vitiligo
, seizures, and
trigeminal neuralgia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females
are more likely to experience the condition than males. Those between the
ages of 5 and 15
are most commonly affected. While no definitive cause is known, there are
suspicions
that Parry-Romberg syndrome is triggered by viral or bacterial infections, other autoimmune diseases, nervous system issues, brain or skull inflammation, and physical trauma.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://journals.sagepub.com/doi/full/10.1177/03331024211043452" target="_blank" rel="noopener noreferrer">Headache in progressive facial hemiatrophy (Parry-Romberg syndrome): A paradigmatic case and systematic review of the literature</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S2210261221000067" target="_blank" rel="noopener noreferrer">Lipofilling as an aesthetic restorative technique for the facial hemiatrophy of Parry-Romberg syndrome: An analysis of 27 cases</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S0967586820302496?casa_token=vEdLej3yPS8AAAAA:A343CTFUyIWkkhJ-uGZVup9Typ0GkB9VnrnU-TY9t_5bR_-koqIFZdA6zmyc6eXaCvI5Y8A3y84" target="_blank" rel="noopener noreferrer">Parry-Romberg syndrome: Imaging features of 3 consecutive cases and review of literature</a> (2020)</li>
<li><a href="http://viejo.medwave.cl/link.cgi/English/Original/CaseReport/7881.act?ver=sindiseno" target="_blank" rel="noopener noreferrer">Progressive hemifacial atrophy or Parry-Romberg syndrome: A pediatric case report</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ParryRombergSyndrome;