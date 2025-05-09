import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const Infertility = (): React.JSX.Element => {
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
          <h1>Infertility</h1>
        </section>

        
        <section className="disease-section">
          <h2>GUARANTEED RESULTS</h2>
          <p>If you are concerned about fertility, work with nation’s top integrative functional women’s health specialist, Dr. Payal Bhandari M.D. She combines the best in Eastern and Western Medicine to understand the root causes and provide personalized treatment plans to enhance your chances of conception and going to full-term pregnancy.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default Infertility;