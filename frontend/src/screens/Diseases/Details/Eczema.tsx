import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Eczema: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Eczema / atopic dermatitis";
  const image = "/img/diseases/eczema.png";
  const description = `Eczema involves chronic inflammation that leaves the skin covered in scaly, itchy lesions. These lesions crack and damage the skin’s outer barrier, which makes it more sensitive and prone to infection.`;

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
            <p>Our skin is a protective shield responsible for keeping harmful microbes out, regulating body temperature, and allowing the body to retain fluids and preventing dehydration. The skin is the largest and most visible organ of the body, and is the magnifying glass of what is actually going on inside your body. On the surface, the skin may show signs of inflammation in the most unpleasant ways. Symptoms may include severe itchiness, thickened or cracked skin, small bumps, or red or brownish-gray patches on multiple areas of the body. the hands, feet, ankles, wrists, neck, upper chest, eyelids, face, scalp, and inside the bend of elbows/knees, small bumps, thickened or cracked skin, and damage from scratching. Cracked lesions can even cause the skin to weep, bleed and crust over. It is reflective of damage to the skin’s outer barrier and more prone to infections. Skin infections can be caused by a virus, bacteria, or fungus. Some viral skin infections include herpes, shingles, and warts typically remain contained within a certain area. Bacterial infections, if left untreated, can spread to other parts of the body. Some examples include folliculitis, cellulitis, and tick-borne rashes. Some examples of fungal skin infections include athlete’s foot, jock itch, and ringworm.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Asthma, depression, anxiety, and other skin conditions (i.e., acne, autoimmune urticaria, pityriasis rosacea, and psoriasis).</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>One in three people in the U.S. face a chronic skin disease at any given time. Eczema and atopic dermatitis are interchangeably used to describe the same underlying issue. They tend to first develop in people before the age of 5 and typically persists for years after, manifesting in periodic flare-ups. Environmental factors, such as cold, dry weather conditions, skin irritants (like perfumes, soaps, detergent, cosmetics, dyes, animal hair, pollen, chemicals, latex, wool, synthetic fibers, or mineral oils), blocked skin pores, or allergies) can trigger flare-ups. Females are believed to be at a higher risk.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37538318/" target="_blank" rel="noopener noreferrer">Prevalence of excessive daytime sleepiness among patients with atopic dermatitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36428114/" target="_blank" rel="noopener noreferrer">Novel insights into atopic dermatitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36792449/" target="_blank" rel="noopener noreferrer">Biomarkers in atopic dermatitis</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36621338/" target="_blank" rel="noopener noreferrer">Comorbidities of atopic dermatitis-what does the evidence say?</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36214830/" target="_blank" rel="noopener noreferrer">Mendelian Randomization Analysis Reveals a Complex Genetic Interplay among Atopic Dermatitis, Asthma, and Gastroesophageal Reflux Disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36695076/" target="_blank" rel="noopener noreferrer">Prevalence of and association between atopic dermatitis and food sensitivity, food allergy and challenge-proven food allergy: A systematic review and meta-analysis</a> (2023)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Eczema;