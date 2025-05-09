import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const RheumaticFever: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Rheumatic fever";
  const image = "/img/diseases/rheumatic-fever.png";
  const description = `Rheumatic fever is a disease that affects the heart, joints, brain, and skin and can cause
permanent damage to the heart if left untreated
.  Although the causal link between strep throat/scarlet fever and rheumatic fever is still undetermined, rheumatic fever has been shown to develop following improperly treated strep throat and scarlet fever cases caused by
group A streptococcus infections of the throat
.`;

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
            <p>Fever, arthritis in the knees, elbows, ankles, and wrists, chest pain, shortness of breath, fast heartbeat, fatigue, chorea (a neurological disorder characterized by jerky involuntary movements), nodules under the skin near joints (rare), rashes of pink rings with clear centers, heart murmurs, enlarged heart, and fluid around the heart.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>In rare cases,
glomerulonephritis or Sydenham’s chorea may also develop
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Children, particularly those between the ages of
5 and 15
, are more commonly affected than other age groups, but anyone can get rheumatic fever. It is rarely seen in children who are
below 3 years old or adults
. Living or working in areas where group A strep can more easily spread (like
schools, daycares, or military training facilities
) puts you at a higher risk. In addition, having experienced rheumatic fever in the past makes you more
susceptible to contracting it again
if you are infected with strep throat or scarlet fever again.
Some individuals have a
family history
of rheumatic fever. This point should be noted because some people carry
specific genes
that have been identified as making them more susceptible to developing rheumatic fever. Lastly, specific
strains of strep bacteria
are more likely to cause rheumatic fever than others.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://australianprescriber.tg.org.au/articles/therapeutics-for-rheumatic-fever-and-rheumatic-heart-disease.html" target="_blank" rel="noopener noreferrer">Therapeutics for rheumatic fever and rheumatic heart disease</a> (2022)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/11206721221074205" target="_blank" rel="noopener noreferrer">Bilateral lipid keratopathy with rheumatic fever in siblings</a> (2022)</li>
<li><a href="https://www.cureus.com/articles/78451-rheumatic-fever-and-rheumatic-heart-disease-related-knowledge-attitude-and-practice-in-saudi-arabia#!/" target="_blank" rel="noopener noreferrer">Rheumatic fever and rheumatic heart disease-related knowledge, attitude, and practice in Saudi Arabia</a> (2021)</li>
<li><a href="https://www.ijpediatrics.com/index.php/ijcp/article/view/3632" target="_blank" rel="noopener noreferrer">Non-adherence to secondary prophylaxis for rheumatic fever</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RheumaticFever;