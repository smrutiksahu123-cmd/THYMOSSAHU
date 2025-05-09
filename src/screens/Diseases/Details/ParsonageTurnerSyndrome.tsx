import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ParsonageTurnerSyndrome: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Parsonage-Turner syndrome";
  const image = "/img/diseases/parsonage-turner-syndrome.png";
  const description = `A neurological autoimmune disease characterized by rapid development of severe shoulder and arm pain followed by muscular atrophy in the areas affected. Typically PTS affects the brachial plexus, the nerve network that extends from the spine to the neck, armpits, and arms, and controls movements and sensations in these areas. Symptoms and severity depend on the specific nerves involved.`;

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
            <p>Sharp, burning pain in one shoulder, the neck, arm, hand, or legs that worsens in the evenings, muscle weakness in the shoulder, reflex issues, numbness or loss of feeling in extremities, partial dislocation of the shoulder joint, limited range of motion in joints, protruding shoulder blade, shortened muscles/tendons, shortness of breath, sweating, swelling, red/purple hands, or spotting of hands.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Polyneuropathy, paresthesia, dysesthesia, and hypoesthesia, and
multiple sclerosis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Male sex
,
surgery
,
strenuous exercise, minor trauma, certain anesthesia medication
, and
viral infection
.
Pre-existing conditions
such as
connective tissue disease
,
lupus
, temporal arteritis,
polyarteritis nodosa
, and childbirth have been identified as potential triggers.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.mdpi.com/2077-0383/12/13/4542" target="_blank" rel="noopener noreferrer">Nerve torsion as a pattern of Parsonage-Turner syndrome: Literature review and two representative cases</a> (2023)</li>
<li><a href="https://jsesreviewsreportstech.org/article/S2666-6391(22)00001-3/fulltext" target="_blank" rel="noopener noreferrer">Parsonage-Turner syndrome after COVID-19 infection</a> (2022)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8546633/" target="_blank" rel="noopener noreferrer">Parsonage-Turner syndrome: a firsthand experience of an uncommon malady</a> (2021)</li>
<li><a href="https://assets.cureus.com/uploads/case_report/pdf/31847/1612430279-1612430271-20210204-18204-a3y67g.pdf" target="_blank" rel="noopener noreferrer">Atypical presentation of Parsonage-Turner syndrome</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ParsonageTurnerSyndrome;