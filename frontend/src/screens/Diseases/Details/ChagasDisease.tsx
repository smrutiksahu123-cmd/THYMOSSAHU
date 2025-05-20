import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ChagasDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Chagas disease";
  const image = "/img/diseases/chagas-disease.png";
  const description = `Also referred to as American trypanosomiasis, Chagas disease is a condition caused by the
Trypanosoma cruzi
parasite commonly found in the Americas (particularly in rural areas of South and Central America). The condition can be contracted through vector-borne transmission (where disease is acquired from an insect bite) or blood transfusions, organ transplantations, consumption of uncooked foods contaminated with the feces of infected insects, accidental lab exposure, or congenital (mother-to-baby) transmission.
Presently, there are two known phases of Chagas disease: acute and chronic. These can range from symptom-free to life-threatening. During the acute phase, which lasts for a few weeks or months, a person could be asymptomatic or experience mild symptoms. Chronic Chagas disease, if left untreated, can lead to serious health complications such as congestive heart failure.`;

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
            <p>The severity or course of Chagas disease can vary depending on age at the time of infection, how they became infected, and the strain of the
T. cruzi
parasite that infects the individual.
Some of the more common symptoms include Romaña’s sign (eyelid swelling), fever, fatigue, body aches, headaches, rash, loss of appetite, diarrhea, vomiting, enlargement of the spleen or liver, swollen glands, chagoma (swelling at bite site), difficulty eating, and constipation.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>M
yocarditis (inflammation of the middle layer of the heart wall), heart failure, altered heart rate/rhythm, cardiac arrest, megaesophagus (enlargement of the esophagus), megacolon (enlargement of the colon), and meningoencephalitis (inflammation of the brain and surrounding tissues).</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Those with
weakened immune systems
(perhaps from chemotherapy or HIV infection) can potentially die during the acute phase of the disease. Poverty and inadequate housing conditions increase the risk of exposure to Chagas disease, particularly in South America, Central America, and Mexico. It can also be transmitted through
blood transfusions or organ transplants
from a person who carries the infection.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37478160/" target="_blank" rel="noopener noreferrer">Chagas disease is related to structural changes of the gut microbiota in adults with chronic infection (TRIPOBIOME Study)</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37024318/" target="_blank" rel="noopener noreferrer">Effective drug discovery in Chagas disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36839607/" target="_blank" rel="noopener noreferrer">Immunopathological Mechanisms Underlying Cardiac Damage in Chagas Disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37070386/" target="_blank" rel="noopener noreferrer">A comprehensive review on potential candidates for the treatment of chagas disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34295833/" target="_blank" rel="noopener noreferrer">Does Autoimmunity Play a Role in the Immunopathogenesis of Vasculitis Associated With Chronic Chagas Disease?</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ChagasDisease;