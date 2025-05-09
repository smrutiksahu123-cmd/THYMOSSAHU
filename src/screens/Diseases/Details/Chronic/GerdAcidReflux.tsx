import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const GerdAcidReflux = (): React.JSX.Element => {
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
          <h1>GERD (Acid Reflux)</h1>
        </section>

        
        <section className="disease-section">
          <h2>WHAT ARE THE MOST COMMON GERD (dyspepsia) SYMPTOMS?</h2>
          <ul><li>heartburn: mild to severe painful burning sensation in the chest</li>
<li>dry cough</li>
<li>sore throat</li>
<li>hoarse voice</li>
<li>belching</li>
<li>bitter or sour taste in the mouth</li>
<li>pressure behind the breastbone</li>
<li>symptoms may worsen when lying down</li></ul>
<p>When these symptoms become more severe and occur at least twice a week, it is called chronic dyspepsia and may present with additional symptoms, such as:</p>
<ul><li>bad breath</li>
<li>nasal congestion</li>
<li>the sensation of the regurgitation of stomach content</li>
<li>asthma-like symptoms</li>
<li>trouble swallowing</li></ul>
<p>Over time, if symptoms are not assessed properly, it may lead to permanent damage of the esophagus and the upper respiratory tract, and cause the following health complications:</p>
<ul><li>bleeding ulcers</li>
<li>nasal polyps</li>
<li>allergies</li>
<li>asthma</li>
<li>dental damage caused by stomach acid eroding the enamel of the teeth</li>
<li>esophageal and stomach cancer</li></ul>
<p>GERD symptoms can easily mimic other, potentially dangerous diseases, such as:</p>
<ul><li>angina or chest pain</li>
<li>gallbladder disease</li>
<li>stomach ulcers</li>
<li>esophagitis, the inflammation of the esophagus</li>
<li>anxiety attacks</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>Guarantees results</h2>
          <p>Gastroesophageal reflux disease can be diagnosed relatively quickly, based on your symptoms and in relation to the whole body, rather than a series of isolated systems Integrative functional medicine physician Dr. Bhandari does not view symptoms associated with dyspepsia as a purely digestive ailment, but rather a response to a more general imbalance in the body. By understanding the root causes of GERD, Dr. Bhandari combines the best in Eastern and Western Medicine and provides personalized treatment plans that drive quick and effective results.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default GerdAcidReflux;