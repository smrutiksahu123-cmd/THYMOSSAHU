import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const Obesity = (): React.JSX.Element => {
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
          <h1>Obesity</h1>
        </section>

        
        <section className="disease-section">
          <h2>Obesity</h2>
          <p>1 in 3 people in the U.S. are overweight to obese. The number continues to increase every year.  There are many factors associated with our obesity epidemic including a nutrient-poor toxin & animal protein heavy diet, overeating with limited home-cooking, excess electronic use, sedentary lifestyle, fast-paced stressful lifestyle, chronic sleep debit, just to name a few.</p>
<p>Obesity is tied to many health problems such as fatty liver disease, cancer, heart disease, infertility, diabetes, thyroid disorders, gynecological and prostate problems, just to name a few. Because the cause of obesity is so complex, the solution to reversing it is not always as straight-forward as originally thought: consume less calories relative to the calories burned.</p>
        </section>
      

        <section className="disease-section">
          <h2>Integrative Approach to Treating Obesity</h2>
          <p>A holistic approach to addressing obesity is the most effective way to addressing the issue. By focusing on a person’s overall health and well-being provides the most lasting results.</p>
<p>Common methods that are used to naturally treat obesity include:</p>
<ul><li>Self-healing</li>
<li>Identifying the root cause of obesity</li>
<li>Intense nutrition counseling centered around teaching patients how to eat and what to eat</li>
<li>Relaxation Therapy which treats the whole body</li>
<li>Regular exercise program</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>Guaranteed Results</h2>
          <p>To learn exactly what you need to do to prevent and reverse complications associated with your condition, work with Thymos Health, the nation’s leading experts in integrative functional medicine. We combine the best in Eastern and Western Medicine to understand the root causes of diseases and provide personalized treatment plans that drive quick and effective results. By caring for the whole person, rather than a series of isolated organ systems, we help you heal and improve your healthspan (quality of life) and lifespan (quantity of life).</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default Obesity;