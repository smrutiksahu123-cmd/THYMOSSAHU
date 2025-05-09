import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const Polymyositis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Polymyositis";
  const image = "/img/diseases/polymyositis.png";
  const description = `Inflammation of the muscles and associated tissues, affecting the skeletal muscles that control movement.`;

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
            <p>Limited ability or inability to walk, run, and lift oneself up, difficulty swallowing, shortness of breath, and muscle aches. Symptoms typically start in the proximal (nearer to the center of the body or point of attachment, such as the elbow) muscles and progress to the distal (
away from the center of the body or from the point of attachment)
muscles.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Systemic lupus erythematosus
,
rheumatoid arthritis
,
scleroderma
,
Raynaud’s
phenomenon, interstitial lung disease, cardiovascular disease, and
Sjogren’s syndrome
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Polymyositis typically occurs after the age of
20
, affects more
females
than males, and can develop following viral infections such as
HIV/AIDS
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.sciencedirect.com/science/article/pii/S0049017220303140?casa_token=5P7r0eGrVDoAAAAA:7p9-C2fSX4Yc23TnOdrGrI5Epz_bCCbjJ3CoObyX7WJA239_FfN3cOJnjSUC-J9xdhzae9wl_bY" target="_blank" rel="noopener noreferrer">Prevalence of interstitial lung disease in polymyositis and dermatomyositis: A meta-analysis from 2000 to 2020</a> (2000)</li>
<li><a href="https://www.ingentaconnect.com/content/wk/bor/2021/00000033/00000006/art00012" target="_blank" rel="noopener noreferrer">Polymyositis: does it really exist as a distinct clinical subset?</a> (2021)</li>
<li><a href="https://academic.oup.com/rheumatology/article/60/7/3398/6046610" target="_blank" rel="noopener noreferrer">Polymyositis: is there anything left? A retrospective diagnostic review from a tertiary myositis center</a> (2021)</li>
<li><a href="https://acrjournals.onlinelibrary.wiley.com/doi/abs/10.1002/art.41566?casa_token=jylx7IZ1CEoAAAAA%3AOBQmAH5t645OqNjrjl3r0lAtJtpS5-HaU6B51O9Ja24jLPqxnowDFmYm4AmFxJouMWGdRmUNsrnLHc_5" target="_blank" rel="noopener noreferrer">Risk prediction modeling based on a combination of initial serum biomarker levels in polymyositis/dermatomyositis– associated interstitial lung disease</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Polymyositis;