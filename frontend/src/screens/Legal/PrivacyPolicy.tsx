// src/screens/Legal/PrivacyPolicy.tsx
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";

import "./PrivacyPolicy.css";

const PrivacyPolicy = (): React.JSX.Element => {
  return (
    <>
      <Navbar />
      <div className="privacy-policy-container">
        <h1>Privacy Policy</h1>
        <p className="effective-date">Effective Date: May 16, 2025</p>
        <p className="last-updated">Last Updated: January 10, 2026</p>

        <section>
          <h2>1. Overview</h2>
          <p>
            This Privacy Policy describes how Thymos Health, Inc. and Thymos Provider Group, PC collect, use, and protect personal and health information.
          </p>
        </section>

        <section>
          <h2>2. Information Collected</h2>
          <p>
            Information collected may include personal information you voluntarily provide, including: account details, health information submitted for care, device data, usage data, and payment information.
          </p>
        </section>

        <section>
          <h2>3. Use of Information</h2>
          <p>
            Information is used to provide telehealth services, coordinate care, operate the platform, ensure security, and comply with legal obligations.
          </p>
        </section>

        <section>
          <h2>4. HIPAA</h2>
          <p>
            Medical information is protected under HIPAA through the Provider Group's Notice of Privacy Practices.
          </p>
        </section>

        <section>
          <h2>5. Data Sharing</h2>
          <p>
            We do not sell personal or health information. Information may be shared with clinicians, vendors, or regulators as required by law.
          </p>
        </section>

        <section>
          <h2>6. Data Security</h2>
          <p>
            We use administrative, technical, and physical safeguards to protect information.
          </p>
        </section>

        <section>
          <h2>7. Your Rights</h2>
          <p>
            You may request access, correction, or deletion of your data subject to applicable law.
          </p>
        </section>

        <section>
          <h2>8. Data Retention</h2>
          <p>
            Information is retained as required by law and clinical standards.
          </p>
        </section>

        <section>
          <h2>9. Children</h2>
          <p>
            The Services are not directed to children under the age of 18. We do not knowingly collect data from minors without guardian consent.
          </p>
        </section>

        <section>
          <h2>10. Changes</h2>
          <p>
            We may update this Privacy Policy from time to time.
          </p>
        </section>

        <section>
          <h2>11. Contact</h2>
          <p>
            For any privacy-related questions, reach out to{" "}
            <a href="mailto:privacy@thymoshealth.com">privacy@thymoshealth.com</a>
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
