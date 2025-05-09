import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PalindromicRheumatism: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Palindromic rheumatism";
  const image = "/img/diseases/palindromic-rheumatism.png";
  const description = `Palindromic rheumatism is a type of arthritis characterized by episodes of joint pain flare-ups, which fortunately do not cause any lasting damage to joints. The attacks that people experience can last for several days and travel from joint to joint.`;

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
            <p>Painful and stiff joints that may feel tender and hot, redness on the skin over the joints, fatigue.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Approximately
one-third
of those with palindromic rheumatism will eventually develop
rheumatoid arthritis
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>Genetic links, infections, hormones, or injury
.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://onlinelibrary.wiley.com/doi/abs/10.1111/1756-185X.14302?casa_token=9i2CU84b3-0AAAAA:SH9d8KTHaF5Xf_ArXgv7tjJtP6vz0MuZOOqaEp7osLXLW1GTY7kKVEQfaaF0bpQ0JSE6zMpZRw5l0pzi" target="_blank" rel="noopener noreferrer">Long-term outcomes of patients with palindromic rheumatism treated with methotrexate</a> (2022)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S0049017220303061?casa_token=nQWTpSpmftUAAAAA:0pjq785Lp20aSKNjDrxtYXnwq1zlOJYX9soqxhcxfuvGfFQyLVnE0I6nP8lwON8yXJTqZgyWAHQ" target="_blank" rel="noopener noreferrer">How should we treat palindromic rheumatism? A systematic literature review</a> (2021)</li>
<li><a href="https://www.tandfonline.com/doi/abs/10.1080/1744666X.2021.1899811" target="_blank" rel="noopener noreferrer">Palindromic rheumatism: a unique and enigmatic entity with a complex relationship with rheumatoid arthritis</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S1297319X21001081" target="_blank" rel="noopener noreferrer">Palindromic rheumatism: Evidence of four subtypes of palindromic-like arthritis based in either MEFV or rheumatoid factor/ACPA status</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PalindromicRheumatism;