import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const DresslersSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Dressler’s syndrome";
  const image = "/img/diseases/dresslers-syndrome.png";
  const description = `Also known as postmyocardial infarction syndrome or postpericardiotomy syndrome, Dressler’s syndrome is characterized by pericarditis (inflammation of the sac surrounding the heart that occurs after damage to the organ itself or to the pericardium).  It is believed to be autoimmune, as evidenced by the presence of myocardial antibodies that could be the cause of inflammation.`;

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
            <p>Symptoms appear anywhere between one week to one month after a heart attack, surgery, or injury to the chest. Some common symptoms include chest pain, fatigue, difficulty breathing, weakness, or fever.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Pleural effusion (​​buildup of fluid between the tissues that line the lungs and the chest), cardiac tamponade (compression of the heart caused by fluid collecting in the sac surrounding the heart), dyspnea (difficulty breathing), and tachycardia (rapid heartbeat).</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>People who have recently suffered a
myocardial infarction
are at risk of developing Dressler’s syndrome. Additional
factors
linked to the disease include viral infection, recent heart surgery, prior history of pericarditis, prednisone treatment, age, blood type, and exposure to halothane anesthesia.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/34672331/" target="_blank" rel="noopener noreferrer">Post-pericardiotomy syndrome: insights into neglected postoperative issues</a> (2022)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34546452/" target="_blank" rel="noopener noreferrer">Treatment and Prophylaxis of Post-pericardiotomy Syndrome in Cardiac Surgery Patients: a Systematic Review</a> (2023)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S2666602221000665" target="_blank" rel="noopener noreferrer">Post-cardiac injury syndrome: An evidence-based approach to diagnosis and treatment</a> (2021)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/34380681/" target="_blank" rel="noopener noreferrer">Cardiac tamponade secondary to Dressler’s syndrome</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DresslersSyndrome;