import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PoemsSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "POEMS syndrome";
  const image = "/img/diseases/poems-syndrome.png";
  const description = `Characterized by polyneuropathy (simultaneous malfunction of many peripheral nerves throughout the body), organomegaly (enlargement of an organ or organs), endocrinopathy (endocrine gland disease that disrupts hormone production), monoclonal gammopathy (abnormal proteins found in the blood), and skin changes. While the cause for this condition remains unknown, the reasons that it becomes chronic are easily detected. POEMS causes an increased plasma cell count. This Is alarming because the overproduction of plasma cells results in an excess amount of a specific protein that can cause damage to other parts of the body. Misdiagnosis is common because of its symptomatic similarity to other disorders.`;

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
            <p>Enlarged liver, spleen and/ or lymph nodes, progressive polyneuropathy, hyperpigmentation, weight loss, fatigue, blood clots, endocrine gland disorders, monoclonal plasma cell proliferative disorders, restrictive lung disease, pulmonary hypertension, respiratory muscle weakness and extravascular fluid overload.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Hypogonadism, Castleman’s disease, organomegaly (enlargement of the spleen, liver, or lymph nodes), peripheral edema, ascites, or pleural effusion), endocrinopathy (excluding diabetes mellitus or hypothyroidism), skin changes, papilledema, thrombocytosis, polycythemia, osteosclerotic myeloma, gynecomastia in males, amenorrhoea in females, hypothyroidism, hypoparathyroidism, hyperprolactinemia,
diabetes
, glucose intolerance, and anemia.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Males
, particularly those of
middle age
, tend to be more affected by POEMS syndrome than females.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.mdpi.com/2077-0383/11/23/7011" target="_blank" rel="noopener noreferrer">Recent advances in the treatment and supportive care of POEMS syndrome</a> (2022)</li>
<li><a href="https://www.nature.com/articles/s41375-020-01101-4" target="_blank" rel="noopener noreferrer">A highly heterogeneous mutational pattern in POEMS syndrome</a> (2021)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/abs/10.1111/ejh.13514?casa_token=szJODJqPn1QAAAAA:-bwJTI6_wst4RF65YZfXBPzrdrV8tHEyQ3vvW1mBFJNHoUYje-T4uVrVxd8oVn-EqeNGNpEJR4S46U9x" target="_blank" rel="noopener noreferrer">POEMS syndrome: A multisystem clonal disorder</a> (2020)</li>
<li><a href="https://n.neurology.org/content/95/3/e268.abstract" target="_blank" rel="noopener noreferrer">Clinical characteristics, risk factors, and outcomes of POEMS syndrome</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PoemsSyndrome;