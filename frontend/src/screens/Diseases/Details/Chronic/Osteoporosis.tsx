import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const Osteoporosis = (): React.JSX.Element => {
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
          <h1>Osteoporosis</h1>
        </section>

        
        <section className="disease-section">
          <h2>Osteoporosis</h2>
          <p>Every bone in the body is living tissue. The bones are always being absorbed and replaced by newer tissue. When we are younger, new bone is created faster than bone is broken down allowing bone mass to increase and for us to grow in height. Commonly, most people reach their peak bone mass in their early 20s. As we age, we lose more bone mass relative to the bone mass created.</p>
<p>Osteoporosis occurs when there is not enough new bone created to replace the old bone.  The bone quality and density begin to decrease at a dramatic rate, and the bones become frail. Non-traumatic fractures can easily occur in weight-bearing areas like the wrist, hips, or spine.  One’s risk factor for developing osteoporosis is partly determined by how much bone mass one accumulates when they were younger.</p>
<p>Osteoporosis is a major health concern, affecting more than 10 million people in the United States.</p>
        </section>
      

        <section className="disease-section">
          <h2>Symptoms of Osteoporosis</h2>
          <p>Generally, there are no symptoms of osteoporosis during the early stages. Once the bones have become weakened by the disease, signs and symptoms including:</p>
<ul><li>Back pain</li>
<li>Gradual loss of height</li>
<li>“Stooped” or “hunched” posture</li>
<li>Non-traumatic bone fracture which occurs more easily than expected</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>Integrative Approach to Preventing & Treating Osteoporosis</h2>
          <p>The most important time to focus on building healthy bones are during the first 3 decades of life. Having sufficient bone-building nutrients from a plant-based diet, as well as regular weight-bearing exercise and a healthy lifestyle are the best protection against and treatment for osteoporosis.</p>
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

export default Osteoporosis;