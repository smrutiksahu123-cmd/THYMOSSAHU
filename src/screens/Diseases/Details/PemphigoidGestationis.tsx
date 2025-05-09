import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PemphigoidGestationis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Pemphigoid gestationis / herpes gestationis";
  const image = "/img/diseases/pemphigoid-gestationis.png";
  const description = `PG occurs when an autoantibody attack separates the epidermis (outermost layer of the skin) from the dermis (layer of skin below the epidermis). This affects pregnant females in their
second or third trimester of pregnancy or during the postpartum period
.`;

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
            <p>Itchy red bumps and fluid-filled blisters resembling a hive-like rash present in the trunk and abdomen, and large raised patches on the skin. Symptoms may improve or go away during pregnancy, but most females have a flare around the time of delivery. PG may occur again once menstruation starts, and in certain cases, the condition can last for months or years after pregnancy.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Graves disease
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>The
median age of onset for PG is around 26-32 years
.
Recurrences of PG in pregnancies
subsequent to the pregnancy of onset are common, and when this occurs the disease is usually more severe and occurs earlier during the pregnancy. The subsequent use of
oral contraceptives
may also cause the disease to flare up again.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.jle.com/fr/revues/ejd/e-docs/severe_pemphigoid_gestationis_responsive_to_intravenous_immunoglobulins_after_initial_treatment_failure_of_combined_oral_steroids_and_cyclosporin_320092/article.phtml" target="_blank" rel="noopener noreferrer">Severe pemphigoid gestationis responsive to intravenous immunoglobulins after initial treatment failure of combined oral steroids and cyclosporin</a> (2021)</li>
<li><a href="https://www.frontiersin.org/articles/10.3389/fphar.2020.583354/full" target="_blank" rel="noopener noreferrer">Treatment of autoimmune bullous disease during pregnancy and lactation: A review focusing on pemphigus and pemphigoid gestationis</a> (2020)</li>
<li><a href="https://www.emjreviews.com/wp-content/uploads/2020/06/Managing-Pemphigoid-Gestationis-1.pdf" target="_blank" rel="noopener noreferrer">Managing pemphigoid gestationis</a> (2020)</li>
<li><a href="http://www.library.wmuh.nhs.uk/wp/library/wp-content/uploads/sites/2/2021/05/Pemphigus-Vulgaris-in-Pregnancy.pdf" target="_blank" rel="noopener noreferrer">Pemphigus vulgaris in pregnancy</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PemphigoidGestationis;