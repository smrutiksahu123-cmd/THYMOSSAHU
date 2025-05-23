import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const ConstipationDiarrhea = (): React.JSX.Element => {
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
          <h1>Constipation/Diarrhea</h1>
        </section>

        
        <section className="disease-section">
          <h2>How to Know Whether You’re Constipated</h2>
          <p>It’s a misconception that constipation means alackof bowel movements. It’s more complex than that. If you experience constipation, you’ll pass three or fewer bowel movements per week, or, you’ll pass more frequent stools that are small, dry, and hard. It is often an unpleasant, forceful, or painful experience. Those strenuous bowel movements will typically require much longer to pass.</p>
<p>Constipation comes with gastric discomfort. It can cause cramping, or sudden sharp pains in the abdomen. It also tends to cause fatigue, as it impedes your body’s ability to properly digest and process nutrients, and the blockage can lead to chronic dehydration. You might even experience diarrhea during constipation, as your system attempts to purge the blockage.</p>
        </section>
      

        <section className="disease-section">
          <h2>Diet</h2>
          <p>In general, the standard western lifestyle is especially prone to causing constipation and other digestive ailments. Why? For starters, it doesn’t tend to include prebiotic or fermented foods, like pickled vegetables or spices which are great for the gut.  The common western diet repeats foods that are likely to cause constipation when eaten in excess since they are extremely acidic and dehydrating. These acidic items include animal products like dairy, poultry, eggs, and red meat, along with bread, pasta, and fatty sugary items. Other dehydrating, acidic items are alcohol and caffeine. The standard American diet is also rich in processed foods which lack bioavailable nutrients and natural fiber.  Any food made with synthetic material are not designed for the gut to easily digest. They are also high in salt and hence, very dehydrating.</p>
<p>An acidic diet (aka, standard Western diet) will cause the body to pull calcium off of the bones in order to neutralize the blood pH and allow cells to function.  The kidneys will try to get rid of this extra calcium but over time will tire out. This will eventually lead to hypercalcemia (excess calcium in the blood stream) and symptoms like constipation, irritable bowel syndrome, inflammatory bowel disease, and eventually diverticulitis, colonic polyps, and cancer.</p>
        </section>
      

        <section className="disease-section">
          <h2>Sedentary Lifestyle</h2>
          <p>Constipation can be worsened by a sedentary lifestyle. Too much time spent inactive, like sitting at a desk or driving for long periods of time, prevents your body from properly digesting food. The inactivity slows your metabolism and keeps you from flexing various muscles.</p>
<p>To prevent or help treat constipation, be sure you’re getting regular exercise. A run, a yoga class, or anything that breaks a sweat will help to boost your metabolic rate, improve digestion, and keep your system moving. Ideally, you should plan to build up a sweat three or four times a week, or fifteen minutes a day. If you are prone to injury or have been inactive for a long period of time, consult a doctor before beginning any intense exercise training routines.</p>
<p>Small lifestyle changes can have a profound impact on your health. Alternating between sitting and standing, for instance, or taking five minutes every hour to get up from your desk and walk around the office, really will make a difference.</p>
        </section>
      

        <section className="disease-section">
          <h2>Health Conditions</h2>
          <p>Constipation can result from a great many underlying health conditions. It can also be an early sign of diabetes, a thyroid disorder, and degenerative disorders like Parkinson’s or muscular dystrophy.</p>
        </section>
      

        <section className="disease-section">
          <h2>Medications</h2>
          <p>Constipation is a frequent side effect from a number of medications and supplements. Minerals like iron and calcium can cause it, in addition to antidepressants, opiates, and antipsychotics. The same is true of antacids and diuretics, predictably, since these intentionally interfere with the digestive processes.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default ConstipationDiarrhea;