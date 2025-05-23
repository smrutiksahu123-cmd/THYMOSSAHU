import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const EnvironmentalToxins = (): React.JSX.Element => {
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
          <h1>Environmental Toxins</h1>
        </section>

        
        <section className="disease-section">
          <h2>Symptoms of High Toxin Load</h2>
          <p>The most common symptoms which represent excess consumption of toxic foods and beverages associated with a high toxin load and the inability to detoxify include any of the following:</p>
<ul><li>Fatigue</li>
<li>Migraines/headaches</li>
<li>Dizziness</li>
<li>Difficulty sleeping</li>
<li>Mood swings</li>
<li>Depression</li>
<li>Anxiety</li>
<li>Irritable stomach.</li></ul>
<p>The immune system consistently reacts to toxins inside foods causing increased food sensitivities and allergies. Some of the most toxic foods rich in additives, chemicals, pesticides, heavy metals, and industrial toxicants are found in all forms of animal protein, processed ready-made food, refined sugar, alcohol, coffee, and chocolate, They are also found in most pharmaceutical medication, candy, chewing gum, tobacco products, and man-made beverages (i.e., alcohol, coffee, black tea).</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default EnvironmentalToxins;