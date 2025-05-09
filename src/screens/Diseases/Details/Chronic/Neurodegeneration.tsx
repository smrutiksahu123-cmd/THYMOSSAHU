import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const Neurodegeneration = (): React.JSX.Element => {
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
          <h1>Neurodegeneration</h1>
        </section>

        
        <section className="disease-section">
          <h2>GUARANTEED RESULTS</h2>
          <p>Happy people can stave off worsening of neurodegeneration five to ten-folds more effectively if they are have a positive attitude versus someone who is pessimistic. If you are a half-glass full person and are suffering from decline in cognitive function, contact Dr. Payal Bhandari M.D. She has over 20 years of experience helping thousands of patients decrease the rate of nerve cell damage.</p>
<p>During your initial consultation Dr. Payal Bhandari, M.D. will take a thorough intake of your medical history and analyze all diagnostic tests previously done. Using these findings and state of the art diagnostic testing, she will uncover all potential causes. A personalized treatment plan is devised that focuses on decreasing the inflammation in the brain and nervous system responsible for most symptoms followed by increasing the rate of growing new, healthy brain tissue. Patients are thrilled to finally have hope that they can keep their disease at bay for years and even be cured.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default Neurodegeneration;