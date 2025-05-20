import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const MeCfs: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Myalgic encephalomyelitis / chronic fatigue syndrome";
  const image = "/img/diseases/me-cfs.png";
  const description = `Myalgic encephalomyelitis (ME), also known as Chronic fatigue syndrome (CFS), is characterized by overwhelming tiredness that is not improved by rest. Those with the condition suffer from fatigue that is so severe it inhibits them from performing daily activities. Cognitive and sleep issues are also common in ME/CFS patients. Due to its similar appearance to other illnesses, diagnosis is challenging. ME/CFS is chronic and sometimes unpredictable, with symptoms and severity fluctuating over time.
Presently, the causes of ME/CFS are unknown. There are no laboratory tests specifically designed to diagnose the condition, nor are there cures available. Symptom management is the current care strategy for most patients.`;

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
            <p>Patients must exhibit three primary symptoms before being diagnosed with ME/CFS:
severe fatigue that lasts six months or longer
post-exertional malaise (a worsening of symptoms that occurs after mental or physical exertion)
sleep problems
Typically, memory issues or orthostatic intolerance (exacerbation of symptoms when standing upright) are also included in the diagnostic criteria.
Other symptoms include muscle pain, joint pain, headaches, tender lymph nodes in the neck/armpits, recurring sore throat, digestive problems, chills and night sweats, allergies, muscle weakness, shortness of breath, irregular heartbeat, and sensitivity to food, odors, noise, light, or chemicals.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Irritable bowel syndrome, depression, sleep disorders, fibromyalgia, anxiety, chronic pelvic pain, orthostatic intolerance, interstitial cystitis, and temporomandibular joint disorder.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Anyone can develop ME/CFS, but it is most frequently found in people between the ages of
20-45
.
Females
tend to be more commonly affected than males. Although previously thought to be more prevalent in white populations,
more recent data
suggests that people of color are the most likely to suffer from ME/CFS. There is also a suspected genetic component to the disease.
Additionally, v
iral infections, immune system problems
,
hormonal imbalances
, and
physical/emotional trauma
are being studied as potential triggers for ME/CFS.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/37579159/" target="_blank" rel="noopener noreferrer">WASF3 disrupts mitochondrial respiration and may mediate exercise intolerance in myalgic encephalomyelitis/chronic fatigue syndrome</a> (2023)</li>
<li><a href="https://www.pnas.org/doi/abs/10.1073/pnas.2024358118" target="_blank" rel="noopener noreferrer">Redox imbalance links COVID-19 and myalgic encephalomyelitis/chronic fatigue syndrome</a> (2021)</li>
<li><a href="https://www.cell.com/trends/molecular-medicine/fulltext/S1471-4914(21)00134-9" target="_blank" rel="noopener noreferrer">Insights from myalgic encephalomyelitis/chronic fatigue syndrome may help unravel the pathogenesis of postacute COVID-19 syndrome</a> (2021)</li>
<li><a href="https://www.mdpi.com/1648-9144/57/5/418" target="_blank" rel="noopener noreferrer">Long COVID and myalgic encephalomyelitis/chronic fatigue syndrome (ME/CFS)– a systemic review and comparison of clinical presentation and symptomatology</a> (2021)</li>
<li><a href="https://www.jci.org/articles/view/132185" target="_blank" rel="noopener noreferrer">Myalgic encephalomyelitis/chronic fatigue syndrome patients exhibit altered T cell metabolism and cytokine associations</a> (2019)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MeCfs;