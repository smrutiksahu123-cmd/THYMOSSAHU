import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const InterstitialCystitisRecurrentUtiS = (): React.JSX.Element => {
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
          <h1>Interstitial cystitis / Recurrent Urinary Tract Infections (UTI’s)</h1>
        </section>

        
        <section className="disease-section">
          <h2>Interstitial Cystitis and Recurrent Uti's</h2>
          <p>Interstitial Cystitis (IC) is a general term for chronic bladder pain and is commonly diagnosed when a patient consistently presents with UTI symptoms with or without positive urine culture. It is caused by chronic inflammation of the bladder associated with suboptimal clearance of toxic waste.</p>
<p>A person diagnosed with IC may suffer from urgency to urinate, a frequency of urination, pelvis pain and pressure, low back pain, vaginal discomfort or any one of these symptoms.</p>
<p>IC responds extremely well to an alkaline diet, increased water hydration, decreased stress and supplements which support the immune system.</p>
<p>Check out the videos to learn more about urinary tract infections, root causes and how to effectively treat them.</p>
<p>If you are suffering with bladder issues that are negatively impacting your health, contact the nation’s leading expert in integrative and functional medicine. Dr. Bhandari realizes that every person is different; their treatment should be too.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default InterstitialCystitisRecurrentUtiS;