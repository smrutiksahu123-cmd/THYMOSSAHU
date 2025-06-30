import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const CrohnSDisease = (): React.JSX.Element => {
  return (
    <div className="chronic-disease-page">
      <Navbar />
      <main className="chronic-disease-main">
        <section className="disease-hero">
          <div className="back-link">
            <a href="/conditions" className="back-to-list">
              ← Back to Disease List
            </a>
          </div>
          <h1>Crohn's Disease</h1>
        </section>

        
        <section className="disease-section">
          <h2>What Are the Most Common Crohn's Disease Symptoms?</h2>
          <p>We are often eager to enjoy a vast variety of foods, usually not giving a second thought to how they affect our health and, specifically, the digestive system. Stomach aches, bowel problems, and other, uncomfortable symptoms may come and go without us ever seriously considering the need to alter our daily diet. It usually takes a prolonged time of serious discomfort for us to entertain the idea that something might be wrong.</p>
<p>Crohn's disease symptoms are known to stay in remission and cause no physical problems for certain periods of time, just to be triggered and flare up again, leading to severe discomfort, usually unexpectedly.</p>
<p>Since inflammation of the lining can occur anywhere in the digestive tract, symptoms may vary. The most typical signs observed are:</p>
<ul><li>frequent diarrhea, often containing pus or blood</li>
<li>abdominal pain, bloating, and/or a feeling of fullness and heaviness</li>
<li>rectal bleeding and pain</li>
<li>unintended weight loss and no appetite</li>
<li>nausea and vomiting</li>
<li>fatigue, extreme sleepiness, and an overall sense of malaise and depression, mostly due to nutrient deficiencies</li>
<li>lack of vitality of skin, nails, and hair, often paired with considerable amount of hair loss</li></ul>
<p>While some of these symptoms may appear in healthy individuals as a result of a temporary digestive problem, frequent and prolonged bouts characterized by these signs are always a cause for concern and a reason to visit your primary care physician. Without prompt attention, you could develop more serious conditions, some of which that may turn into real medical emergencies, such as:</p>
<ul><li>anal fissure: a tear in the anal tract, leaking bloody discharge in the rectum</li>
<li>obstruction of the gastrointestinal tract</li>
<li>bowel perforation</li>
<li>swelling and obvious distension of the abdomen</li>
<li>sudden, severe abdominal pain</li>
<li>fever</li></ul>
<p>An early diagnosis can become life-saving: it will ensure that the disease progression is caught in time, leading to a more easily manageable condition that doesn't have to steal your work, physical activities, or other recreational time.</p>
        </section>
      

        <section className="disease-section">
          <h2>How Is Crohn's Disease Diagnosed?</h2>
          <p>Diagnosing Crohn's disease may often prove to be a complicated task, given the complexity of symptoms, the varying degree of their severity, and the fact that the signs may not manifest the same way for all patients. It is likely that several different types of tests are needed, after considering your symptoms, their frequency, and seriousness. These examinations may include:</p>
<ul><li>laboratory tests, showing internal bleeding, inflammation, infection, anemia, and nutritional deficiencies</li>
<li>imaging technologies, such as X-ray, CT-scan, colonoscopy, and endoscopy</li></ul>
<p>After careful consideration, a highly trained integrative functional medicine physician can determine the presence of Crohn's disease, its location in the digestive tract, and its state of progression. As a patient suffering from chronic inflammatory bowel disease, it is imperative to develop a close, trusting, and reliable relationship with your integrative functional medicine physician to prevent the worsening of your condition and even to restore the standard functions of the digestive system.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default CrohnSDisease;