import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const OncologySupport = (): React.JSX.Element => {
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
          <h1>Oncology Support</h1>
        </section>

        
        <section className="disease-section">
          <h2>Cancer and Integrative Oncology Support</h2>
          <p>Our immune system protects us from disease and infection. When your immune system begins attacking healthy cells in your body by mistake, it increases your risk of developing autoimmune disorders which over time, can lead to cancer. A dysfunctional immune system presents with a variety of symptoms, making it difficult to diagnosis cancer in its earliest stages of development.</p>
<p>Institutingintegrative oncology support for both prevention and during cancer treatment can dramatically help improve health outcomes. It optimizes the function of the entire body to enhancing immune function and discourage cancer growth. Integrative oncology looks at all levels of health, including the physical, emotional and energetic in order to cares for the whole person.</p>
<p>Dr. Payal Bhandari, M.D. specializes in Integrative Oncology. She supports, educates and empowers her patients to become actively involved in their cancer journey. She addresses the root cause of cancer on a cellular level and formulates personalized treatment plans utilizing a combination of evidence-based complementary therapies and Western medicine for all phases of cancer treatment.</p>
        </section>
      

        <section className="disease-section">
          <h2>The Top Cancers Which Strike Women Today Are:</h2>
          <p>#1.  Breast Cancer – 26% of all cancers.</p>
<p>#2.  Lung Cancer – 14% of all cancers.</p>
<p>#3.  Colon Cancer – 10% of all cancers.</p>
<p>#4.  Uterine Cancer – 6% of all cancers.</p>
<p>#5.  Non-Hodgkin’s Lymphoma – 4% of all cancers.</p>
<p>#6.  Ovarian Cancer – rare but deadly.</p>
<p>70% to 80% of cancers are caused by environmental factors. Only 20% to 30% of cancers are caused by genetics.</p>
        </section>
      

        <section className="disease-section">
          <h2>Top Environmental Factors Which Increase the Risk of Cancer</h2>
          <p>Certain environmental factors directly impact the integrity of the immune system.  If the immune system becomes weakened over a long period of time, cancer cells accumulate and eventually cause cancer. The top environmental factors tied to causing cancer are:</p>
<ul><li>Diet</li>
<li>Tobacco use or secondhand exposure to smoke, radon gas, arsenic, soot, or tar</li>
<li>Alcohol use</li>
<li>Stress levels</li>
<li>Sleep quality</li>
<li>Physical activity level</li>
<li>Radiation exposure (i.e., chest x-rays and mammograms)</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>Treatment</h2>
          <p>Diet is one of the biggest contributors to causing abnormal hormonal changes, nutritional deficiencies and pathological overgrowth of microbiomes responsible for most cancers. Lifestyle choices are also increasing our risk of developing cancer.  Most cancers can be avoided successfully.  Unfortunately conventional Western medicine does not focus on the root causes of cancer and instead, uses treatments which add a great deal of stress to an already weak body. They often cause patients to suffer deadly side effects, such as extreme fatigue, depression, loss of muscle mass and strength, neuropathy, memory and cognitive complications, compromised immune system, hormone alterations, hair loss, and osteoporosis to name just a few.</p>
<p>Extensive scientific research has consistently shown that integrative oncology is essential for understanding cancer at the root level and making sure to support every organ. By utilizing time-tested, scientifically-proven, natural, non-toxic therapies which include nutrition and lifestyle counseling and optimization of vitamins, supplements and other immune boosters, a person is better supported and able to more effectively treat cancer.</p>
<p>Integrative oncology is based on better understanding cancer on a cellular level and making sure every vital organ is well supported. By focusing on caring for the whole person, Dr. Payal Bhandari, M.D. has helped hundreds of patients at risk or with cancer experience better health outcomes.</p>
<p>If you would like to learn more about your cancer risk and how to prevent cancer, please contact Dr. Payal Bhandari M.D. If you are being treated for cancer, Dr. Bhandari can help you strengthen your immune system and fight the cancer more effectively.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default OncologySupport;