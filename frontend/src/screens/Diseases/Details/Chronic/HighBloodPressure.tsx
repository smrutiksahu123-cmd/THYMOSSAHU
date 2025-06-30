import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const HighBloodPressure = (): React.JSX.Element => {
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
          <h1>Hypertension (High Blood Pressure)</h1>
        </section>

        
        <section className="disease-section">
          <h2>What Is Hypertension?</h2>
          <p>Our heart pumps blood throughout the body to deliver nutrients and oxygen to each part of the body. The blood pressure is a measure of the force required for blood to circulate through the blood vessels and pump blood throughout the body. Hypertension is when there is too much pressure in the blood vessels. This excessive chronically high pressure damages the blood vessels and cause major health problems. Some of the complications include:</p>
<ul><li>An enlarged or weakened heart which fails to pump enough blood through the body and eventually causes heart failure.</li>
<li>An aneurysm, an abnormal bulge in the wall of the artery. When an aneurysm bursts, it causes severe bleeding, and possible immediate death.</li>
<li>Narrowing of the blood vessels causes kidney failure, heart attacks, or a stroke. In the legs narrowing of the blood vessels leads to necrosis of the bones and soft tissue and possible need for an amputation.</li>
<li>Blood vessels in the eye can rupture and bleed, causing vision problems and even blindness.</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>Causes of Hypertension</h2>
          <p>Hypertension is mainly caused by lifestyle and diet choices.  Some of the most common causes of hypertension are:</p>
<ul><li>Regular consumption of alcohol (more than 2 drinks per setting for men and 1 drink per setting for women)</li>
<li>Regular tobacco use</li>
<li>Physical inactivity</li>
<li>Regular consumption of processed or pre-packaged ready-made food</li>
<li>Regular consumption of fatty food, excess sugar, and animal protein</li>
<li>Chronic sleep debit</li>
<li>Chronic stress</li>
<li>Being overweight or obese</li>
<li>Medications like birth control pills and hormone therapy</li>
<li>Chronic diseases like diabetes, kidney disease, and sleep apnea</li>
<li>Family history of hypertension</li>
<li>Age over 60</li>
<li>Ethnicities such as African-Americans and Hispanics have a higher risk versus Caucasians.</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>Diagnosis and Treatment</h2>
          <p>There are two important numbers when blood pressure is taken using a sphygmomanometer: systolic pressure and diastolic pressure.</p>
<ul><li>Systolic pressure is the first number and also the higher number. This reading is taken when the heart contracts.</li>
<li>Diastolic pressure is the second number and also the lower number. This reading is taken when the heart relaxes and fills up with blood.</li></ul>
<p>Normal readings are around 120 mmHg systolic over 80 mmHg diastolic</p>
<p>Blood pressure can increase with age since the arteries become stiffer and narrower from plaque build-up. Spikes in blood pressure are normal. For example, blood pressure can be temporarily elevated when we’re excited, acutely stressed, and after intensive exercise. Blood pressure is lower when we sleep and just upon awakening.</p>
<p>High blood pressure is diagnosed when the blood pressure is persistently elevated on at least three separate days. The best way to treat or prevent hypertension is by making the right lifestyle and dietary changes customized to your needs. This is where integrative medicine can help tremendously and help you either never have to start blood pressure medication or reduce how much you need to take to prevent major complications.</p>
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

export default HighBloodPressure;