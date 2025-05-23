import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const SleepProblems = (): React.JSX.Element => {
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
          <h1>Sleep Problems</h1>
        </section>

        
        <section className="disease-section">
          <h2>Sleep Problems</h2>
          <p>Most adults need 8 to 10 hours of sleep each night, and most children need at least 11 to 12 hours of sleep per night. Without sufficient daily sleep, one can easily become sapped of energy leading to a negative impact on mood, work performance, and daily quality of life.  Having trouble sleeping or not getting enough sleep most nights is extremely disruptive to one’s life.  If you often awaken not feeling rested, your health will quickly suffer leading to problems with attention, focus, concentration, mood, blood pressure, heart health, hormone balance, and weight gain.</p>
        </section>
      

        <section className="disease-section">
          <h2>Common Causes of Sleep Problems Include:</h2>
          <ul><li>Stress –Being apprehensive about work, school, health, or family can take a toll on your mental health.</li>
<li>Anxiety –Anxieties, either the everyday type or more serious ones, can rattle the sleep cycle. Constantly worrying about being able to fall asleep can make it that much harder as well.</li>
<li>Depression –Depression, as well as other mood disorders, can make sleeping difficult.</li>
<li>Medical conditions –Chronic pain, trouble breathing, or other medical conditions can cause insomnia.</li>
<li>Changes in one’s environment or work schedule–Working swing shifts, starting work very early or very late can disrupt one’s sleep cycle. This cycle helps guide our sleep-wake cycle, metabolism, and body temperature.</li>
<li>Inadequate sleep habits –Having an irregular sleep schedule, participating in stimulating activities before bed (i.e., on electronics at night, having a hot bath or an intense conversation), eating a large meal less than 3 hours before bed, poor sleep environment, or using one’s bed for other activities other than for sleep or sex can trigger insomnia.</li>
<li>Medications –Certain medications can disrupt your sleep. Some examples include antidepressants, heart and blood pressure medications, allergy medications, stimulants, decongestant and weight-loss products containing caffeine or other stimulants.</li>
<li>Nicotine, alcohol, and caffeine -These drugs are stimulating and hinder deep quality sleep.  Caffeine, in the form of coffee, decaf, black tea, green tea, or chocolate, can remain in the bloodstream for over 14 to 21 hours.</li></ul>
<p>Alcohol may seem to help put a person to sleep faster because it is a sedative. The problem is alcohol hinders deep sleep and commonly causes a person to awaken multiple times through the night and have restless sleep (even if the person doesn’t remember awakening).</p>
        </section>
      

        <section className="disease-section">
          <h2>Common Symptoms of Insomnia Include:</h2>
          <ul><li>Trouble falling sleep (i.e., taking more than 30 minutes to fall asleep)</li>
<li>Trouble staying asleep and getting only 6 or less hours of sleep 3 or more times per week for over 1 + months.</li>
<li>Waking up too early</li>
<li>Feeling sluggish or unrefreshed after a night’s sleep</li>
<li>Feeling tired or sleepy during the daytime</li>
<li>Depression, irritability, or anxiety</li>
<li>Trouble paying attention, focusing on tasks, or remembering</li>
<li>Increased errors or accidents</li>
<li>Tension headaches</li>
<li>GI issues</li></ul>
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

export default SleepProblems;