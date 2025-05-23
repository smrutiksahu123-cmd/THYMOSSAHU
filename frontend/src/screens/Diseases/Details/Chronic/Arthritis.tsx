import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const Arthritis = (): React.JSX.Element => {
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
          <h1>Arthritis</h1>
        </section>

        
        <section className="disease-section">
          <h2>What Is Arthritis?</h2>
          <p>Arthritis is inflammation of a joint(s).  Inflammation is known as the body’s attempt to protect itself through its attempts to remove foreign toxic substances and start the healing process. Your body’s inflammatory response is triggered when tissues are injured by bacteria, trauma, toxins, heat, or any other cause. Although inflammation helps heal wounds, too much inflammation, and inflammation lasting for long periods of time, is harmful to the body. Inflammation can be aggravated by lifestyle habits.</p>
<p>Many of us make the mistake of assuming that arthritis is something that develops as we age and that nothing can be done about it. Since May is Arthritis Awareness Month, we thought it would be a good time to talk about a very common but impairing chronic illness that can be prevented, improved, or even reversed with healthy lifestyle changes.</p>
<p>Sometimes the signs of a chronic illness can be easy to miss. Our lives often whisk us away and distract us from what’s happening with our bodies. We can be experiencing chronic inflammation long before we actually start to feel it and take notice. We all experience different kinds of inflammation for various reasons at any given time. However, if you’re asking yourself whether it’s arthritis, you may be onto something.</p>
<p>How do you know if you are experiencing inflammation? Well, inflammation can be as overt as a swollen knee.  It can also happen inside our bodies to a much less noticeable extent, building up over time and becoming a serious problem. Chronic or excess inflammation causes most chronic diseases like diabetes, heart disease, stroke, liver problems, cancer, dementia, fibromyalgia, and autoimmune disease like thyroid disorder, multiple sclerosis, and rheumatoid arthritis.</p>
<p>According to the Centers for Disease Control and Prevention (CDC), 52.5 million people report having been diagnosed with some form of arthritis by their doctor. Arthritis may be caused by an underlying disease, infection, or a genetic defect. Arthritis may cause chronic pain, stiffness, and swelling in the joints and can impair a person’s ability to perform regular daily tasks. It is more common among adults aged 65 years or older, but people of all ages (including children) can be affected by arthritis.</p>
<p>When younger people experience joint pain, they hardly ever consider the possibility that it could be a symptom of arthritis. That's why it's important to increase awareness about the importance of lifelong joint health. Taking steps early in life to protect your joints can help prevent further pain and future permanent damage.</p>
        </section>
      

        <section className="disease-section">
          <h2>Two Types of Inflammation:</h2>
          <p>Acute Inflammation</p>
<p>Acute Inflammation begins fast and lasts for a few days to possibly a few weeks. It can become severe quickly. Some examples of acute inflammation are the common cold, the flu, bronchitis, headache, or joint pain. A person may experience pain, immobility, being flushed, or swollen.</p>
<p>Chronic Inflammation</p>
<p>Chronic Inflammation lasts for several months to years. It occurs from chronic exposure to a low-intensity irritant/toxin or an auto-immune response to an allergen. Allergies, arthritis, heart disease, thyroid disorder, diabetes, and most cancers are linked to chronic inflammation.</p>
        </section>
      

        <section className="disease-section">
          <h2>Common Types of Arthritis</h2>
          <p>There are over 200 different kinds of arthritis and related conditions. Some common forms of arthritis include:</p>
<ul><li>Osteoarthritis:the most common type.  It is a degenerative “wear-and-tear” joint disease where pain and swelling stem from the progressive loss of cartilage in the joints. It is considered a normal symptom of aging and can also result from previous damage to the joints.</li>
<li>Rheumatoid arthritis:the second most common type of arthritis.  It is characterized by inflammation, swelling, fatigue, and pain in the hands (especially the knuckles), wrists, elbows, shoulders, knees, and feet. This type of arthritis affects people’s abilities to function more severely, but on the bright side, diagnosing rheumatoid arthritis early can help reduce the impact of the disease on your daily quality of life.</li>
<li>Juvenile rheumatoid arthritis:It come in multiple forms and affects young children. Diagnosing this type of arthritis early will give your child a better chance to adapt, form healthy habits, and learn how to manage symptoms successfully to reduce the impact it has in their daily life.</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>Arthritis Symptoms</h2>
          <p>Early signs of arthritis may be mistaken as vague ghost pains or some sort of injury, strain, or overuse of joints. You may feel tenderness in joints and experience some temporary loss in function. Symptoms can vary depending on what type of arthritis it is. Common symptoms of arthritis include:</p>
<ul><li>Chronic pain</li>
<li>Decreased range of motion in the affected region (joints)</li>
<li>Redness of the joint</li>
<li>Swelling of the joint</li>
<li>Joint tenderness</li>
<li>Joint warmth</li>
<li>Limping</li>
<li>Locking of the joint</li>
<li>Stiffness in the joints</li>
<li>Weakness in the joints</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>How to Prevent and Improve Arthritis Symptoms</h2>
          <p>The best way to prevent or help resolve inflammation is to listen to your body and pay attention to what increases or reduces your body’s inflammatory response. Making changes to your lifestyle one step at a time will make a huge difference.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default Arthritis;