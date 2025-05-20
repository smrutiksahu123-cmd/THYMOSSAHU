import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const CrohnsDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Crohn’s disease";
  const image = "/img/diseases/crohns-disease.png";
  const description = `A type of chronic inflammatory bowel disease that causes inflammation throughout the gastrointestinal (GI) tract. In individuals with Crohn’s disease, inflammation occurs as autoantibodies attack cells in the intestinal region of the GI tract. Notably, the inflammation may appear and reappear throughout time, with flare-ups sometimes occurring in response to dietary choices or medication disruptions/changes.
Inflammation can occur anywhere along the GI tract in continuous or segmented regions, though the specific location of this inflammation is unique to each person. Consequently, Crohn’s disease is typically categorized according to which part or parts of the gut are most affected.`;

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
            <p>Severe diarrhea or constipation, fever, fatigue, weight loss, malnutrition, abdominal pain, rectal bleeding/blood in your stool, mouth sores, inflammation of the skin, eyes, joints, liver, or bile ducts, kidney stones, anemia, and delayed physical or sexual development.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>There is a debate as to the existence of a
connection between Crohn’s disease and celiac disease, but all conclude that Crohn’s disease is more common in those with celiac disease than in the general population. Overlapping symptoms between the two conditions include abdominal pain, diarrhea, anemia, and short stature.
Patients with Crohn’s disease and
ulcerative colitis
have a similarly increased risk of depression and anxiety after surgery or hospitalization. Additionally, these patients have to worry about chronic diseases, extraintestinal manifestations, and more “piggybacking” on their illness.
Recent research
shows that inflammatory bowel disease (Crohn’s disease and ulcerative colitis) may lead to the development of psoriasis and psoriatic arthritis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>The cause of Crohn’s disease is still unknown, but genetic links are suspected due to
evidence
that has found multiple members of the same family affected.
Diet, nonsteroidal anti-inflammatory medications (like ibuprofen or naproxen sodium), cigarette smoking, and stress may aggravate Crohn’s disease, but do not cause the disease.
Recent research
suggests
that
hereditary, genetic, immunological, and environmental factors contribute to Crohn’s disease development.
Caucasians of Ashkenazi Jewish descent and people of African descent in North American and the United Kingdom
are among the most at-risk individuals to develop Crohn’s disease.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36645152/" target="_blank" rel="noopener noreferrer">Antioxidants, minerals and vitamins in relation to Crohn’s disease and ulcerative colitis: A Mendelian randomization study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36702360/" target="_blank" rel="noopener noreferrer">Modulating the Microbiome for Crohn’s Disease Treatment</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37443813/" target="_blank" rel="noopener noreferrer">Autophagy in Crohn’s Disease: Converging on Dysfunctional Innate Immunity</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36243353/" target="_blank" rel="noopener noreferrer">Food Processing and Risk of Crohn’s Disease and Ulcerative Colitis: A European Prospective Cohort Study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37165883/" target="_blank" rel="noopener noreferrer">Novel fibro-inflammatory biomarkers associated with disease activity in patients with Crohn’s disease</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CrohnsDisease;