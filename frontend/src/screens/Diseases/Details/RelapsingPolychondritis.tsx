import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const RelapsingPolychondritis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Relapsing polychondritis";
  const image = "/img/diseases/relapsing-polychondritis.png";
  const description = `Characterized by recurrent inflammation of the cartilage and other tissues, RP affects the ears, nose, joints, eyes, skin, heart valves, and brain.`;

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
            <p>Tenderness and swelling of cartilage in one or both ears, cartilage collapse at the bridge of the nose resulting in a saddle nose deformity, nasal stuffiness or fullness and crusting, pain and redness on the eyes, ears, and nose, vertigo, hearing loss, low grade, fever, loss of appetite, sore throat, anterior neck pain, and hoarseness.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hodgkin’s lymphoma, myelodysplastic syndromes,
Crohn’s disease
,
ulcerative colitis
,
diabetes mellitus type 1
, thyroid disorders, arterial hypertension,
rheumatoid arthritis
, vasculitis, and
Sjogren’s syndrome
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>RP has been found to
affect males and females equally with diagnosis most commonly occurring at  40 to 60 years
of age. Further research is still needed to identify specific environmental and genetic risk factors for the condition.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pulmonarychronicles.com/index.php/pulmonarychronicles/article/view/1087" target="_blank" rel="noopener noreferrer">Relapsing polychondritis presenting as otitis externa</a> (2023)</li>
<li><a href="https://www.jstage.jst.go.jp/article/internalmedicine/62/3/62_9411-22/_article" target="_blank" rel="noopener noreferrer">Relapsing polychondritis and aseptic meningoencephalitis</a> (2023)</li>
<li><a href="https://www.wjgnet.com/2307-8960/full/v10/i23/8360.htm" target="_blank" rel="noopener noreferrer">Relapsing polychondritis causing breathlessness: Two case reports</a> (2022)</li>
<li><a href="http://cts.tgcd.org.tr/abstract.php?id=115" target="_blank" rel="noopener noreferrer">A case of relapsing polychondritis developing tracheomalacia</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RelapsingPolychondritis;