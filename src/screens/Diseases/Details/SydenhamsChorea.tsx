import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const SydenhamsChorea: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Sydenham’s chorea";
  const image = "/img/diseases/sydenhams-chorea.png";
  const description = `Characterized by rapid, jerky, irregular, and involuntary movements (especially of the face and limbs). In children, these symptoms often appear after strep throat or rheumatic fever, caused by a group A streptococcus infection. Group A streptococcus bacteria can react with a part of the brain called the basal ganglia to cause Sydenham’s chorea.`;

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
            <p>Uncoordinated movements, slurred speech stumbling, muscular weakness, tics, obsessions, compulsions, inattention, and anxiety.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Attention deficit hyperactivity disorder and affective disorders,
Hashimoto’s thyroiditis
,
systemic lupus erythematosus
, and arthritis.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Sydenham’s chorea affects nearly
30% of individuals with rheumatic fever.
Children from ages
5 to 18 are most affected, and it is three times more likely to occur in females
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.dovepress.com/rare-recurrence-of-sydenham-chorea-in-an-adult-a-case-report-peer-reviewed-fulltext-article-IMCRJ" target="_blank" rel="noopener noreferrer">Rare recurrence of Sydenham Chorea in an adult: A case report</a> (2023)</li>
<li><a href="https://onlinelibrary.wiley.com/doi/10.1111/ped.14318" target="_blank" rel="noopener noreferrer">Efficacy of levetiracetam in the treatment of Sydenham chorea</a> (2020)</li>
<li><a href="https://journals.sagepub.com/doi/10.1177/0883073820951364" target="_blank" rel="noopener noreferrer">Sydenham’s Chorea: Putaminal Enlargement</a> (2020)</li>
<li><a href="https://cms.galenos.com.tr/Uploads/Article_47763/BTD-16-355-En.pdf" target="_blank" rel="noopener noreferrer">Evaluation of patients with an initial diagnosis of chorea: Sydenham Chorea and Differential Diagnosis</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SydenhamsChorea;