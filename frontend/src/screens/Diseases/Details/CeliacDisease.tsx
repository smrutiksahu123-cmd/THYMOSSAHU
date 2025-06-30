import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const CeliacDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Celiac Disease";
  const image = "/img/diseases/celiac-disease.png";
  const description = `Celiac disease is also known as celiac sprue or gluten-sensitive enteropathy. It occurs when the gut is unable to break down the protein gluten, commonly found in grains such as wheat, barley, and rye. Undigested food particles damage the gut lining, leak into the bloodstream, and trigger inflammation.`;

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
            <p>The symptoms and signs of Celiac disease can be categorized as digestive-related or non-digestive-related, and present differently in children versus adults. The severity of symptoms can negatively impact sleep, mood, emotional regulation, cognitive function, and daily quality of life. Recurrent digestive symptoms include diarrhea, constipation, bloating, abdominal pain, nausea, vomiting, and pale or smelly stool. Others may experience mouth ulcers, headaches/migraines, fatigue, dizziness, heart palpitations/arrhythmia, joint pain, bone discomfort, seizures, urinary frequency, tremors, poor muscle coordination / balance issues, tingling or numbness in hands and/or feet. Malabsorption of nutrients can lead to various vitamin and mineral deficiencies that can present as weight loss or inability to gain weight, failure to reach developmental milestones or form tooth enamel, loss of menstruation, abnormal bone growth (especially of jaw and stature), frequent bruising, and fainting.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>Skin conditions (i.e., Dermatitis Herpetiformis, Chronic Urticaria, Atopic Dermatitis/Eczema, and Vitiligo), Type 1 or 2 Diabetes, Pernicious Anemia, bone loss (Osteoporosis), bone softening (Osteomalacia), recurrent infections due to reduced spleen and gut function, Sjögren’s Syndrome, Autoimmune Thyroid Disorders, Connective Tissue Disease, IgA Deficiency, Postural Orthostatic Tachycardia Syndrome (POTS), Liver and Biliary Tract Disorders, food intolerance or allergic reactions, vision problems, cognitive impairment (such as memory issues, foggy brain, and attention deficit), and emotional dysregulation (i.e., anxiety, depression, and heightened pain sensitivity).</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>HLA-DQ2 or HLA-DQ8 genes, with environmental triggers of ingestion of gluten. Note that approximately 40% of the population has these genes, but only about 3% of this group has Celiac disease. In rare cases, it has been reported that Celiac disease has been triggered by pregnancy, childbirth, or viral infection, including COVID-19. However, in some of these cases, Celiac disease or gluten intolerance was already present and the triggers worsened the disease. One current school of thought holds that Celiac disease may be a spectrum of gluten intolerance and that those with gluten intolerance with no evidence of intestinal villi damage have a milder form of Celiac disease. Risk factors include related family members with Celiac disease or, with lesser percentages, other autoimmune diseases such as Dermatitis Herpetiformis, Type 1 Diabetes, Down Syndrome or Turner Syndrome, Autoimmune Thyroid Disease, Microscopic Colitis, or Addison’s.</p>
        </section>

        
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                <li><a href="https://pubmed.ncbi.nlm.nih.gov/36067801/" target="_blank" rel="noopener noreferrer">The Immunobiology andPathogenesisof Celiac Disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37373122/" target="_blank" rel="noopener noreferrer">Celiac Disease and the Risk of Cardiovascular Diseases</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/37124373/" target="_blank" rel="noopener noreferrer">COVID-19 and celiac disease: a review</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36705326/" target="_blank" rel="noopener noreferrer">Migraine, inflammatory bowel disease and celiac disease: A Mendelian randomization study</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/36674460/" target="_blank" rel="noopener noreferrer">New Developments in Celiac Disease Treatment</a> (2023)</li>
<li><a href="https://www.tandfonline.com/doi/abs/10.1080/02739615.2023.2259291" target="_blank" rel="noopener noreferrer">Associations between executive functioning and adherence in pediatric celiac disease</a> (2023)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/31560900/" target="_blank" rel="noopener noreferrer">Preparation of Gluten-Free Foods Alongside Gluten-Containing Food May Not Always Be as Risky for Celiac Patients as Diet Guides Suggest</a> (2020)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/31673859/" target="_blank" rel="noopener noreferrer">Psychological Needs and Services in a Pediatric Multidisciplinary Celiac Disease Clinic</a> (2020)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/31880669/" target="_blank" rel="noopener noreferrer">Mental Health Disorders and Psychosocial Distress in Pediatric Celiac Disease</a> (2020)</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/31868785/" target="_blank" rel="noopener noreferrer">A Quantitative Assessment of Gluten Cross-contact in the School Environment for Children with Celiac Disease</a> (2020)</li>
            </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CeliacDisease;