import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const PrimaryBiliaryCirrhosis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Primary biliary cirrhosis";
  const image = "/img/diseases/primary-biliary-cirrhosis.png";
  const description = `Caused by a buildup of bile (a substance used to facilitate digestion and eliminate toxins in the liver) due to progressive destruction of the bile ducts by the immune system, this disease can eventually lead to liver damage and cirrhosis.`;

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
            <p>Fatigue, itchy skin, dry eyes and mouth, and pain in the upper right abdomen, fatty deposits (xanthomas) on the skin around the eyes, eyelids or in the creases of the palms, soles, elbows or knees, yellowing of the skin (jaundice), hyperpigmentation, musculoskeletal pain, swollen feet and ankles, weight loss, diarrhea, and high cholesterol.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Osteoporosis,
rheumatoid arthritis
,
Raynaud’s
phenomenon,
SLE
,
multiple sclerosis
,
Sjögren’s syndrome
,
scleroderma
,
polymyositis
, thyroid disease, and
type 1 diabetes
.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>PBC occurs
more often in females
than males. It is commonly diagnosed in adults between
30 to 90
years of age
(source)
.
Family history
of the disease is another risk factor. In addition,
bacterial infections
such as urinary tract infections (UTIs) have been associated with PBC. Environmental factors, including
smoking cigarettes and exposure to toxic chemicals
have also been associated with PBC.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://www.sciencedirect.com/science/article/pii/S1590865820310859?casa_token=plD3XhYfxCcAAAAA:_w6bpB4Ocxbxy_wyGJW9CaAOwgz1HZ_s_gEWdlpthuTT7OSc9wEaaRSYwBYLhVae4ib0zyVlj5k" target="_blank" rel="noopener noreferrer">Risk factors for recurrent primary biliary cirrhosis after liver transplantation: A systematic review and meta-analysis</a> (2021)</li>
<li><a href="https://journals.lww.com/ajg/citation/2021/03000/empagliflozin_eliminates_refractory_ascites_and.34.aspx" target="_blank" rel="noopener noreferrer">Empagliflozin eliminates refractory ascites and hepatic hydrothorax in a patient with primary biliary cirrhosis</a> (2021)</li>
<li><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8299325/" target="_blank" rel="noopener noreferrer">Autoimmune biliary diseases: primary biliary cholangitis and primary sclerosing cholangitis</a> (2021)</li>
<li><a href="https://www.sciencedirect.com/science/article/pii/S0168827821002452?casa_token=IKthZKW4F-MAAAAA:G2WnQ2NxJiyBW5W2xzrqeQeTZmD881F7rTa5bpwJ6jA328dGCZGCuvlWtheqDS4G0XipwiGYhEE" target="_blank" rel="noopener noreferrer">Association of bezafibrate with transplant-free survival in patients with primary biliary cholangitis</a> (2021)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrimaryBiliaryCirrhosis;