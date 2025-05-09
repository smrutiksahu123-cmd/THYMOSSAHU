import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const SjogrenSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Sjögren’s syndrome";
  const image = "/img/diseases/sjogren-syndrome.png";
  const description = `When the glands responsible for producing moisture in the eyes, mouth, and other parts of the body are destroyed by autoantibodies.`;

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
            <p>Dry mouth, dry eyes, skin/nose dryness, dysfunction of other organs, joint pain, skin rashes, shortness of breath, numbness and tingling, swelling of glands on face and neck, vaginal dryness, and fatigue.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Rheumatoid arthritis
,
scleroderma
,
systemic lupus erythematosus
,
discoid lupus
,
hypothyroidism
,
Graves disease
, pulmonary fibrosis, chronic adaptive hepatitis,
primary biliary cirrhosis
, and
interstitial cystitis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Females
are more likely to have Sjögren’s syndrome than males. If you have
family members with Sjögren’s syndrome
, you are at a higher risk of having Sjögren’s syndrome, too.</p>
        </section>

<section className="disease-section" key="For Healthcare Providers (CE credit)">
            <h2>For Healthcare Providers (CE credit)</h2>
            <p>Optimizing Outcomes for Patients Experiencing Systemic Manifestations of Sjögren’s Disease
Patients with Sjögren’s Disease (SjD) face a variety of complex systemic symptoms that are difficult to recognize and manage. In this engaging clinical case challenge, learn tips to identify the non-sicca features of SjD, as well as the latest recommendations for the use of systemic therapies. Test your skills and see how you stack up against other health care professionals.
This activity is delivered by
PRIME Education
in partnership with
United Rheumatology
and the
Sjögren’s Foundation
.</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>Claire’s Story: Gender Bias & The Long Road to Diagnosis</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/38314846/" target="_blank" rel="noopener noreferrer">Interstitial Cystitis in Sjögren’s Syndrome</a> (2024)</li>
<li><a href="https://e-journal.unair.ac.id/MOG/article/view/26016" target="_blank" rel="noopener noreferrer">Comprehensive management of pregnant women with Sjögren’s syndrome</a> (2022)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/11206721221091375" target="_blank" rel="noopener noreferrer">Dry eye in Sjögren’s syndrome- characteristics and therapy</a> (2022)</li>
<li><a href="https://www.jrheum.org/content/48/8/1343.2" target="_blank" rel="noopener noreferrer">Lymphoma and Sjörgen syndrome: A common overlapping syndrome?</a> (2021)</li>
<li><a href="https://www.intechopen.com/chapters/77572" target="_blank" rel="noopener noreferrer">Fibroblastsin Sjögren’s syndrome</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SjogrenSyndrome;