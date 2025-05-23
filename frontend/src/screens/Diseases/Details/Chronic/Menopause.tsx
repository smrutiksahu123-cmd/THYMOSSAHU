import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const Menopause = (): React.JSX.Element => {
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
          <h1>Menopause</h1>
        </section>

        
        <section className="disease-section">
          <h2>Taking an Integrative Health Approach</h2>
          <p>Integrative functional medicine physician Dr. Payal Bhandari, M.D. has worked with women for over twenty years to help them make the transition through menopause smooth, leaving them more energized without needing to rely on using HRT (Hormone Replacement Therapy).</p>
<p>By focusing on the whole body, physically, emotionally and mentally, and combining the best in Eastern and Western medicine, Dr. Bhandari is able to help women mitigate their menopausal symptoms and decrease their risk of many chronic diseases often associated with the aging process.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default Menopause;