import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AutoimmuneRetinopathy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Autoimmune retinopathy";
  const image = "/img/diseases/autoimmune-retinopathy.png";
  const description = `Occurs when the immune system attacks the eye’s retina, causing inflammation.`;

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
            <p>Common symptoms are night blindness, visual field defects, episodic flashing lights (photopsia), changes in the pigment of the retina, and retinal tissue loss.
Symptoms may differ based on which retinal cells are affected, as CAR affects both cones and rods while MAR affects just rods.
Symptoms specific to cones:
photopsia, photosensitivity, hemeralopia, loss of color vision, diminished visual acuity, and diminished central vision.
Symptoms specifically related to rods:
Photopsia, nyctalopia, prolonged dark adaptation, and peripheral visual field loss.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Non-paraneoplastic AIRs may
coexist
with
Hashimoto’s thyroiditis
,
Grave’s disease
,
rheumatoid arthritis
,
multiple sclerosis
,
autoimmune hepatitis
, and
bullous pemphigoid
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Risk factors
differ based on the type of AIR present. MAR is more frequent in males, while females are more affected by CAR and non-paraneoplastic AIR. In addition, patients with non-paraneoplastic AIR are younger than those with the other forms. Individuals with a family
history of autoimmune disease
s may also be at greater risk for developing AIR.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37099128/" target="_blank" rel="noopener noreferrer">Serum antiretinal antibodies and cytokine profiling in autoimmune retinopathy and their association with clinical outcomes</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36915715/" target="_blank" rel="noopener noreferrer">Limited Clinical Value of Anti-Retinal Antibody Titers and Numbers in Autoimmune Retinopathy</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36052416/" target="_blank" rel="noopener noreferrer">Antireconverin antibodies in ocular chronic graft versus host disease: A new cause of nonparaneoplasic autoimmune retinopathy</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/35853491/" target="_blank" rel="noopener noreferrer">Plasma Antiretinal Autoantibody Profiling and Diagnostic Efficacy in Patients With Autoimmune Retinopathy</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutoimmuneRetinopathy;