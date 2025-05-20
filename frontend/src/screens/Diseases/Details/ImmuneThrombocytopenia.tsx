import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ImmuneThrombocytopenia: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Immune thrombocytopenia / autoimmune thrombocytopenia purpura";
  const image = "/img/diseases/immune-thrombocytopenia.png";
  const description = `Immune thrombocytopenia (ITP), also known as autoimmune thrombocytopenia purpura, involves
low levels of cells that help
with
blood clotting
, resulting in significant bruising or bleeding. This can be chronic in adults, but full recoveries can typically be expected for children.`;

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
            <p>Easy or excessive bruising, particularly from the gums or nose, superficial bleeding into the skin on the lower legs (appears as petechiae – pinpoint, round spots that appear on the skin), blood in urine, stools, or vomit, unusually heavy menstrual flow, purple bruises, and frequent nosebleeds.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
, hepatitis C,
type 1 diabetes
, renal failure, lymphoma, and leukemia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>ITP is two to three times more common in females than in males, occurring more often in younger females
. Sometimes the reason that ITP develops is unknown, but some of the conditions that may be triggers are
infections
(such as HIV, hepatitis, mumps, or flu),
medications
that cause an allergy that cross-reacts with platelets,
pregnancy, autoimmune diseases
(such as SLE or rheumatoid arthritis, or antiphospholipid syndrome), and
low-grade lymphomas
and
leukemias
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.statpearls.com/point-of-care/30098/" target="_blank" rel="noopener noreferrer">ITP-Immune throbocytopenic purpura</a> (2023)</li>
<li><a href="http://www.econferencezone.org/index.php/ecz/article/view/1995" target="_blank" rel="noopener noreferrer">Idiopathic thrombocytopenic purpura in pregnancy</a> (2023)</li>
<li><a href="https://web.p.ebscohost.com/abstract?direct=true&profile=ehost&scope=site&authtype=crawler&jrnl=09739122&AN=148410380&h=vr2OO5ffbTQWisPiOW8kLS5dEcqgqHmpY7fCE8I%2bGJRHEaM2H1VUaxIR6J5tthIYja%2fBeBJIWeqJJ962R9mlNQ%3d%3d&crl=c&resultNs=AdminWebAuth&resultLocal=ErrCrlNotAuth&crlhashurl=login.aspx%3fdirect%3dtrue%26profile%3dehost%26scope%3dsite%26authtype%3dcrawler%26jrnl%3d09739122%26AN%3d148410380" target="_blank" rel="noopener noreferrer">The approach to managing the patients with idiopathic thrombocytopenic purpura: A case-control study</a> (2020)</li>
<li><a href="https://academic.oup.com/cei/article/201/3/258/6403141" target="_blank" rel="noopener noreferrer">Complement activation in patients with immune throbocytopenic purpura according to phases of disease course</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ImmuneThrombocytopenia;