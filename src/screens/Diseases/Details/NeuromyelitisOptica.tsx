import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const NeuromyelitisOptica: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Neuromyelitis optica / Devic’s disease";
  const image = "/img/diseases/neuromyelitis-optica.png";
  const description = `Inflammation of the optic nerve, which carries information from the eye to the brain, accompanied by inflammation of the spinal cord. The disease can take on either a monophasic form that involves a single attack of symptoms, or a relapsing form involving periodic flares of symptoms.`;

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
            <p>Blindness in one or both eyes, numbness, weakness, or paralysis in the legs or arms, painful spasms, sensation loss, bladder/bowel dysfunction, and uncontrollable vomiting and hiccups. Children are more likely to develop neurological symptoms such as seizures.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>SLE
,
Sjogren’s syndrome
, and
rheumatoid arthritis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Devic’s disease is
more common in populations of Asian or African descent
and
smoking cigarettes
has been identified as a risk factor.
The relapsing form of Devic’s disease is seen more often in females, whereas the monophasic form
appears to affect both sexes equally
. Children
usually develop the monophasic form
of the condition.</p>
        </section>

<section className="disease-section" key="Read More">
            <h2>Read More</h2>
            <p>Savannah’s Story: Finding My Inner Superwoman While Battling a Rare Disease
Meshach’s Story: Believing in Yourself and Turning Burdens Into Blessings</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.sciencedirect.com/science/article/pii/S2211034823002262?casa_token=1ZQXyTVwcIEAAAAA:rNe2rS3Xv2ZANh6mevNjuACORjCeziO-FfqfjQGF0-kQVZOwkf7_SB6BIbZkRBm3xb8Lu6Jra3Q" target="_blank" rel="noopener noreferrer">Symptomatic trigeminal autonomic cephalalgias in neuromyelitis optica spectrum disorders</a> (2023)</li>
<li><a href="https://www.mdpi.com/1422-0067/22/16/8946" target="_blank" rel="noopener noreferrer">Th17-related cytokines as potential discriminatory markers between neuromyelitis optica (Devic’s disease) and multiple sclerosis– A review</a> (2021)</li>
<li><a href="https://go.gale.com/ps/i.do?id=GALE%7CA656992792&sid=googleScholar&v=2.1&it=r&linkaccess=abs&issn=25894528&p=HRCA&sw=w&userGroupName=anon%7E9eaa54d3&aty=open-web-entry" target="_blank" rel="noopener noreferrer">Devic’s disease: A rare case presentation</a> (2021)</li>
<li><a href="https://www.cambridge.org/core/journals/canadian-journal-of-neurological-sciences/article/extensive-neuromyelitis-optica-spectrum-disorder-at-first-presentation/67F21E8F74CBFB4D04EE66B435388CD9" target="_blank" rel="noopener noreferrer">Extensive neuromyelitis optica spectrum disorder at first presentation</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NeuromyelitisOptica;