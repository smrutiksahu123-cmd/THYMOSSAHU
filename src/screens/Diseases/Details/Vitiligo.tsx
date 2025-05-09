import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Vitiligo: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Vitiligo";
  const image = "/img/diseases/vitiligo.png";
  const description = `A skin disease that occurs when autoantibodies attack melanocytes (the skin cells that produce melanin or the chemical that produces skin color). There are two main types of vitiligo: non-segmental (symmetrical white patches on both sides of the body) and segmental (affects just one area of the body). There are also several subtypes.`;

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
            <p>Loss of hair and skin pigmentation on the face, hands, arms, feet, groin, and genitals, early whitening/graying of your hair, eyelashes, eyebrows, or beard, and lost pigmentation of the mucous membranes (specifically in the mouth and nose-lining tissues).</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Social or psychological distress, higher susceptibility to sunburns and skin cancers, eye problems – retina or iris inflammation, hearing loss, and other autoimmune diseases such as
hypothyroidism
,
multiple sclerosis
, and
rheumatoid arthritis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>A
family history of vitiligo
or other autoimmune conditions, having an
autoimmune condition
, experiencing a
trigger event
(such as severe sunburn, emotional stress, or skin trauma like direct skin contact with a chemical), and having skin
cancers
such as melanoma, or lymphatic system cancers like non-Hodgkin lymphoma.</p>
        </section>

<section className="disease-section" key="Read Monwabisi's Story">
            <h2>Read Monwabisi's Story</h2>
            <p>Growing up with Vitiligo, Growing into Self-Acceptance</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/38139134/" target="_blank" rel="noopener noreferrer">Vitiligo: Pathogenesis and New and Emerging Treatments</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/38162970/" target="_blank" rel="noopener noreferrer">Exploratory axis factoring for identifying the self-esteem latent factors and their correlation with the life quality of persons suffering from vitiligo</a> (2023)</li>
<li><a href="https://www.jwmdc.com/index.php/jwmdc/article/view/22" target="_blank" rel="noopener noreferrer">Psychosocial Problems Associated with Vitiligo: A Correlational Study on Vitiligo Patients</a> (2022)</li>
<li><a href="https://www.cureus.com/articles/75808-vitiligo-associated-autoimmune-disorders-a-woman-with-vitiligo-and-incipient-hypothyroidism#!/" target="_blank" rel="noopener noreferrer">Vitiligo-Associated Autoimmune Disorders: A woman with vitiligo and incipient hypothyroidism</a> (2021)</li>
<li><a href="https://karger.com/drm/article/236/6/571/114586/Vitiligo-A-Review" target="_blank" rel="noopener noreferrer">Vitiligo: A Review</a> (2020)</li>
<li><a href="https://www.e-ijd.org/article.asp?issn=0019-5154;year=2020;volume=65;issue=6;spage=443;epage=449;aulast=Ghosh" target="_blank" rel="noopener noreferrer">Chemical vitiligo: A subset of vitiligo</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Vitiligo;