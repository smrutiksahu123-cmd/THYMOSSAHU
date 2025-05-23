import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const Endometriosis = (): React.JSX.Element => {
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
          <h1>Endometriosis</h1>
        </section>

        
        <section className="disease-section">
          <h2>What Is Endometriosis?</h2>
          <p>Endometriosis is characterized by abnormal uterine cell growth (endometrium) found outside of the uterus - around the pelvic organs, bowels, ovaries and/or fallopian tubes. Endometrium naturally responds to changing hormone levels that occur during menstruation, causes bleeding. Unlike normal menstrual blood which flows through the cervix and vagina, endometrial tissue found outside of the uterus has nowhere to escape and thus remains trapped inside the body.</p>
        </section>
      

        <section className="disease-section">
          <h2>What Causes Endometriosis?</h2>
          <p>Conventional Western medicine is somewhat perplexed by endometriosis. Various theories exist instead of definite answers, yet it is almost certain that high levels of estrogen are responsible for the physiological changes that take place and cause endometriosis. Some of the most commonly accepted theories are:</p>
<ul><li>Retrograde menstruation</li>
<li>Uterine cell-containing menstrual blood may flow back into the fallopian tubes and pelvis, where the cells attach to the outer layer of the organs, creating endometrial cells outside of the uterus.</li>
<li>Induction theory</li>
<li>Healthy cells that line the uterine cavity convert into abnormal cells due to receiving abnormal hormonal signals. These abnormal cells slowly transform the inside lining of the uterus.</li>
<li>Surgical scar theory</li>
<li>During a pelvic surgery (most often C-section), uterine cells get transferred outside of the uterus, then attach to the incision and later spread around in the pelvic cavity.</li>
<li>Immune system-related complications</li>
<li>Abnormal hormone levels may lead to some women's immune systems causing uterine cells to grow outside of the uterus.Western medicine often misdiagnosis endometriosis as pelvic inflammatory disease (PID), ovarian cysts, or irritable bowel syndrome (IBS) and further complicates the issue by prescribing treatment that has nothing to do with the root cause of the patient’s symptoms.</li></ul>
<p>Abnormal hormone levels may lead to some women's immune systems causing uterine cells to grow outside of the uterus.</p>
<p>Western medicine often misdiagnosis endometriosis as pelvic inflammatory disease (PID), ovarian cysts, or irritable bowel syndrome (IBS) and further complicates the issue by prescribing treatment that has nothing to do with the root cause of the patient’s symptoms.</p>
<p>Endometriosis Symptoms</p>
<p>Interestingly, large percentages of women don't experience concerning symptoms in the first stages of disease development. When endometriosis symptoms are present, they can range from mild discomfort to serious problems, yet the severity of symptoms experienced is not an accurate way to determine the progress and degree of the disease.</p>
<p>Symptoms may include:</p>
<ul><li>pelvic, abdominal, and lower back pain, especially right before the start of menstruation</li>
<li>heavy, irregular, or prolonged cycles experienced</li>
<li>painful bowel movements, urination, and sexual intercourse</li>
<li>infertility</li>
<li>chronic fatigue, generalized feeling of discomfortSymptoms may differ from person to person since they are often dependent on the location of the endometrial tissue. Eastern medicine regards endometriosis as the sluggish movement of blood and energy inside of the body.  It is important to get the right diagnosis in order to receive the most effective treatment.</li></ul>
<p>chronic fatigue, generalized feeling of discomfort</p>
<p>Symptoms may differ from person to person since they are often dependent on the location of the endometrial tissue. Eastern medicine regards endometriosis as the sluggish movement of blood and energy inside of the body.  It is important to get the right diagnosis in order to receive the most effective treatment.</p>
        </section>
      

        <section className="disease-section">
          <h2>Integrative Health Treatments for Endometriosis</h2>
          <p>It is extremely important to understand your body, menstrual cycle, and discover its unique patterns and traits. This way when unusual changes and disruptions occur, we can be prepared and ready to begin to find our way back to the restoration of our health.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default Endometriosis;