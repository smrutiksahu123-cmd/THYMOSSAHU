import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const CeliacDisease: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Celiac disease";
  const image = "/img/diseases/celiac-disease.png";
  const description = `Also known as celiac sprue or gluten-sensitive enteropathy, celiac disease causes damage to the small intestine in response to gluten consumption. Gluten is a protein found in wheat, barley, and rye products. Over time the damage to the small intestine’s lining often causes systemic symptoms and damage.
Sometimes an individual experiences no symptoms, which is known as asymptomatic celiac disease.`;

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
            <p>The symptoms and signs can be categorized as digestive-related or non-digestive-related. Furthermore,
the experiences of adults with celiac disease may be somewhat different from those of children.
Diarrhea,
constipation – chronic or intermittent,
bloating,
pain (abdominal, intractable, severe, chronic),
nausea,
vomiting,
weight loss/
inability to gain weight, nutritional
malabsorption,
swollen belly,
pale or particularly pungent stool,
failure to crawl on stomach at 6 months and failure to settle and difficulty sleeping (for infants), m
outh ulcers, h
eadaches, m
igraines, f
atigue, d
izziness, p
alpitations/arrhythmia, j
oint and bone pain, b
one growth issues (e.g., jaw, and/or stature),
loss of menstruation, d
elayed puberty, s
eizures, f
requency of urination, e
motional volatility, a
nxiety, d
epression, a
nemia, failure to form t
ooth enamel, c
hronic or frequent sinus infections, i
ncreased frequency of childhood and other diseases/illnesses, o
steoporosis, o
steomalacia, s
kin rashes, eczema, i
nsomnia,
lactose intolerance, v
ision changes or decline, t
remors,
balance issues,
tingling or numbness in hands and/or feet,
cognitive difficulties such as short and/or long-term memory loss, foggy brain, attention deficits,
poor muscle coordination, frequent bruising (often brown in appearance), and f
ainting.</p>
        </section>

<section className="disease-section" key="Coexisting Diseases and Conditions">
            <h2>Coexisting Diseases and Conditions</h2>
            <p>This
article
, published in the peer-reviewed journal Nutrients, details a review of skin conditions seen in children with celiac disease. Some key takeaways include:
•
Dermatitis Herpetiformis
:
is a skin manifestation of celiac disease that causes an itchy, burning rash. It is mostly seen in adult patients with celiac disease, with the average onset occurring between 30-40 years of age. It resolves itself with the removal of gluten from the diet, and typically only flares upon gluten ingestion.
•
Chronic Urticaria:
Children with celiac disease were found to be at a significantly higher risk of developing chronic urticaria than the general pediatric population. While the relationship between the two isn’t clear, the gluten-free diet helps to induce remission in both diseases.
•
Atopic Dermatitis:
Despite some conflicting data and no definitive link between the two, celiac disease testing is still encouraged if a child presents with atopic dermatitis, as it is frequently associated with environmental allergies and food allergies.
•
Vitiligo
:
An increased frequency of celiac disease has been found in children with vitiligo.
Other coexisting diseases and conditions include
type 1 diabetes
, pernicious anemia, osteoporosis (loss of bone density)/osteomalacia (bone softening), hyposplenism (limited/reduced spleen function),
Sjögren’s syndrome
, autoimmune thyroid disorders, connective tissue disease, IgA deficiency, Postural Orthostatic Tachia Cardiac Syndrome (POTS), and liver and biliary tract disorders.</p>
        </section>

<section className="disease-section" key="Risk Factors and Prevalence">
            <h2>Risk Factors and Prevalence</h2>
            <p>HLA-DQ2 or HLA-DQ8 genes, with environmental triggers of ingestion of gluten. Note that approximately 40% of the population has these genes, but only about 3% of this group has celiac disease.
In rare cases, it has been reported that celiac disease has been triggered by pregnancy, childbirth, or viral infection, including Covid-19.  However, in some of these cases, celiac disease or gluten intolerance was already present and the triggers worsened the disease.
One current school of thought holds that celiac disease may be a spectrum of gluten intolerance and that those with gluten intolerance with no evidence of intestinal villi damage have a milder form of celiac disease.
Risk factors include related family members with celiac disease or, with lesser percentages, other autoimmune diseases such as
dermatitis herpetiformis
,
type 1 diabetes
, Down syndrome or Turner syndrome, autoimmune thyroid disease, microscopic colitis, or
Addison’s
.</p>
        </section>

<section className="disease-section" key="Wondering If You Have Celiac Disease?">
            <h2>Wondering If You Have Celiac Disease?</h2>
            <p>That can be a difficult question to answer, as CD can develop in childhood or adulthood, involve gastrointestinal or seemingly unrelated symptoms, or even present as asymptomatic. Symptoms such as abdominal bloating and pain, fatigue, joint pain, depression, anxiety, migraines, and seizures can easily be mistaken as signs of other issues and autoimmune conditions, including IBS, Crohn’s disease, and thyroid and hormone problems.
Thankfully, knowledge of this particular autoimmune disease has increased over the past few decades and we now have ample resources at our fingertips.
The Celiac Disease Foundation has compiled a
helpful guide
to classical and non-classical CD, as well as common
symptoms of celiac disease
, including digestive symptoms in children and non-digestive-related symptoms more commonly found in adults.
If you’re concerned you may have celiac disease, head over to their
screening and diagnosis pages
to get more information about the next steps to take.</p>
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