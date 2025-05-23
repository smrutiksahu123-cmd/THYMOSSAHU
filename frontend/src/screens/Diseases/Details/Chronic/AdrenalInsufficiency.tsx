import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const AdrenalInsufficiency = (): React.JSX.Element => {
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
          <h1>Adrenal Insufficiency</h1>
        </section>

        
        <section className="disease-section">
          <h2>Chronic Fatigue & Adrenal Insufficiency</h2>
          <p>The adrenal glands are located on top of each kidney. They manage how the body responses physical and mental stress.</p>
        </section>
      

        <section className="disease-section">
          <h2>What Is Adrenal Insufficiency?</h2>
          <p>Adrenal insufficiency occurs when a person has been under chronic stress, overstimulating and over-tiring the adrenal glands as well as the rest of the endocrine system. The glands are no longer able to produce enough stress hormones, such as cortisol and aldosterone, to support the body and mind’s demand.</p>
<p>Primary adrenal insufficiency (commonly known as Addison’s disease)is an extremely rare autoimmune disorder where the outer layer of the adrenal gland (the adrenal cortex) is slowly destroyed by the body’s immune system over several months to years. It can present with any of the following symptoms:</p>
<ul><li>Muscle weakness and fatigue</li>
<li>Weight loss and decreased appetite</li>
<li>Darkening of the skin</li>
<li>Low blood pressure causing dizziness or fainting</li>
<li>Salt craving</li>
<li>Low blood sugar level</li>
<li>Nausea, diarrhea, or vomiting</li>
<li>Muscle or joint pains</li>
<li>Irritability, mood swings, or depression</li>
<li>Body hair loss</li>
<li>Sexual dysfunction</li></ul>
<p>Secondary adrenal insufficiencyis common. It develops when a chronic state of stress causes the pituitary gland (located in the brain) to not longer be able to produce enough of the hormone Adrenocorticotropin (ACTH), responsible for stimulating the adrenal glands to make the stress hormone cortisol.</p>
        </section>
      

        <section className="disease-section">
          <h2>Chronic Fatigue</h2>
          <p>Feeling tired is one of the most common complaints patients experience. Chronic fatigue is characterized by extreme fatigue that cannot be explained by another underlying medical condition. The fatigue becomes worse when engaging in physical or mental activity, and does not improve with rest.</p>
<p>Chronic fatigue is caused by the energy box of the cells (the mitochondria) being malnourished and instead, flooded with toxins and inflammatory mediators. It can be worsened by infections, liver and kidney congestion, hormone imbalances, or psychological stress.</p>
<p>Chronic fatigue is very common especially when the adrenal glands are functioning below the minimum threshold.  It can flare up during intense or long periods of stress.</p>
<p>Many factors can cause a person to become more susceptible to chronic adrenal fatigue. These include the following:</p>
<ul><li>Lifestyles habits (i.e., poor diet, substance abuse, chronic sleep debit, high level of chronic stress),</li>
<li>Chronic illness or repeated infections,</li>
<li>Long periods of feeling trapped or helpless (i.e., in unhealthy relationships, stressful jobs, poverty),</li>
<li>Maternal adrenal fatigue during pregnancy.</li></ul>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default AdrenalInsufficiency;