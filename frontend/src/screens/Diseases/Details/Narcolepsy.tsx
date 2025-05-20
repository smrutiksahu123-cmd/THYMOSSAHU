import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Narcolepsy: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Narcolepsy";
  const image = "/img/diseases/narcolepsy.png";
  const description = `Narcolepsy is a
chronic neurological disorder
that disrupts the brain’s ability to regulate sleep-wake cycles. It is characterized by excessive daytime sleepiness and sudden sleep attacks.
The condition is divided into
two types
:
Narcolepsy Type 1 (NT1)
– Associated with
cataplexy
(sudden loss of muscle tone).
Narcolepsy Type 2 (NT2)
– Does
not
include cataplexy.
In normal sleep cycles, the brain transitions from non-rapid eye movement (NREM) sleep to rapid eye movement (REM) sleep gradually. However, individuals with narcolepsy bypass NREM and enter REM sleep almost immediately. This disruption occurs both at night and during the day, causing
REM-related symptoms
such as vivid dreams, sleep paralysis, and hallucinations while awake.
Growing evidence suggests that narcolepsy, particularly NT1, is an autoimmune disease.
Research indicates that the body’s immune system mistakenly attacks
hypocretin-producing neurons in the brain
, leading to
a deficiency of hypocretin (orexin),
a key neurotransmitter that regulates wakefulness and REM sleep.`;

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
            <p>Symptoms of narcolepsy vary in severity but often include:
Excessive daytime sleepiness
(EDS) – Persistent drowsiness and sudden sleep episodes.
Cataplexy
(NT1 only) – Sudden muscle weakness triggered by emotions.
Sleep paralysis
– Temporary inability to move or speak when falling asleep or waking up.
Disrupted nighttime sleep
– Frequent awakenings and poor sleep quality.
Hallucinations
– Vivid dream-like experiences while awake or falling asleep.
Automatic behavior
– Performing routine tasks without awareness or memory.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Narcolepsy is frequently associated with other medical conditions, including:
Sleep disorders:
Obstructive sleep apnea, insomnia, restless leg syndrome.
Neurological & psychiatric conditions:
Migraines, schizophrenia, ADHD, anxiety, depression.
Metabolic & autoimmune conditions:
Diabetes, obesity, fibromyalgia, chronic pain, arthritis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>The onset of narcolepsy is most common between ages 10 and 20, but it can develop at any age.
Key risk factors include:
Genetic predisposition
– Those with a family history are
20-40 times more likely
to develop narcolepsy.  The
HLA-DQB1*06:02
gene, which is linked to autoimmune diseases, increases susceptibility.
Low hypocretin levels
– Most NT1 patients have a severe deficiency of this wake-promoting neurotransmitter.
Infections & immune triggers
– Studies suggest that
H1N1 influenza and certain vaccines
may trigger narcolepsy in genetically susceptible individuals, though more research is needed.
Environmental Triggers:
Infections
(such as H1N1 flu)
and certain vaccines
(like the Pandemrix H1N1 vaccine in Europe) have been associated with NT1 onset, suggesting an immune-triggered response.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://sleep.hms.harvard.edu/education-training/public-education/sleep-and-health-education-program/sleep-health-education-17" target="_blank" rel="noopener noreferrer">Developing New Narcolepsy Treatments (2022)</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/abs/10.1111/jsr.13631?casa_token=XhNxB7LumtgAAAAA:0f1HXYz34V1hzAFw6qMxrS9R9OkuzS-DGx2QuCxbcPlg8H-nQ6Oz3bww1336BDkf2kThNS6SrTQYeXT3" target="_blank" rel="noopener noreferrer">Narcolepsy (2022)</a> (2022)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/full/10.1111/ene.14888" target="_blank" rel="noopener noreferrer">European guideline and expert statements on the Management of narcolepsy in adults and children (2021)</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S1087079221000253" target="_blank" rel="noopener noreferrer">Cardiovascular disorders in narcolepsy: Review of associations and determinants (2021)</a> (2021)</li>
<li><a href="https://link.springer.com/article/10.1007/s40263-019-00689-1" target="_blank" rel="noopener noreferrer">Recently approved and upcoming treatments for narcolepsy (2020)</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Narcolepsy;