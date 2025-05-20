import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const UlcerativeColitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Ulcerative colitis";
  const image = "/img/diseases/ulcerative-colitis.png";
  const description = `A condition involving the formation of ulcers and inflammation of the innermost layer of the colon and rectum of the digestive tract.`;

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
            <p>Fatigue, fever, nausea, weight loss, diarrhea, passing blood with stool, rectal pain, rectal bleeding, the urgency to defecate, and abdominal pain.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Anemia, colorectal cancer, osteoporosis,
rheumatoid arthritis
,
Crohn’s disease
,
juvenile idiopathic arthritis
,
lichen planus
, and
autoimmune hepatitis
.
Recent research
shows that inflammatory bowel disease (
Crohn’s disease
and ulcerative colitis) may lead to the development of psoriasis and psoriatic arthritis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Ulcerative colitis is more likely to develop between the
ages of 15 and 30 years old
. Research has also indicated that
family history
of the disease is a risk factor. Ulcerative colitis is generally more common amongst
Caucasians.
Jewish populations, specifically Ashkenazi Jews
, have a high prevalence of the disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.cureus.com/articles/131777-cytomegalovirus-colitis-in-a-patient-with-ulcerative-colitis-on-vedolizumab-monotherapy#!/" target="_blank" rel="noopener noreferrer">Cytomegalovirus colitis in a patient with ulcerative colitis on vedolizumab monotherapy</a> (2023)</li>
<li><a href="https://www.bryanhousepub.org/src/static/pdf/JCMP-2022-4-9_17.pdf" target="_blank" rel="noopener noreferrer">Review of immunotherapy for ulcerative colitis</a> (2022)</li>
<li><a href="https://www.intechopen.com/chapters/83372" target="_blank" rel="noopener noreferrer">Etiology of ulcerative colitis</a> (2022)</li>
<li><a href="https://www.intechopen.com/chapters/83269" target="_blank" rel="noopener noreferrer">Role of interventional IBD in management of ulcerative colitis (UC)- associated neoplasia and post-operative pouch</a> (2022)</li>
<li><a href="https://www.thieme-connect.de/products/ejournals/abstract/10.1055/a-1481-8032" target="_blank" rel="noopener noreferrer">Reliability of the endoscopic ultrasound ulcerative colitis (EUS-UC) score for assessment of inflammation in patients with ulcerative colitis</a> (2021)</li>
<li><a href="https://link.springer.com/article/10.1007/s00423-021-02295-6" target="_blank" rel="noopener noreferrer">State-of-the-art surgery for ulcerative colitis</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default UlcerativeColitis;