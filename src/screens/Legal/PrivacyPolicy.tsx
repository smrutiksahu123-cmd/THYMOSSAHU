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
        <p className="effective-date">Effective Date: May 15, 2025</p>

        <section>
          <h2>1. Information We Collect</h2>
          <p>
            We collect personal information you voluntarily provide, including:
            your name, email address, medical history, uploaded documents, and
            responses to intake forms. We also collect technical data such as
            IP address, browser type, and site usage through cookies.
          </p>
        </section>

        <section>
          <h2>2. Use of Your Information</h2>
          <p>
            We use your information to deliver personalized telehealth services,
            connect you with licensed providers, support workflow tracking, and
            improve the platform. We follow HIPAA-aligned best practices.
          </p>
        </section>

        <section>
          <h2>3. Storage and Security</h2>
          <p>
            All data is stored on secure, HIPAA-compliant cloud platforms (e.g.,
            Firebase and Google Cloud). We implement encryption, access controls,
            and monitoring to protect your information.
          </p>
        </section>

        <section>
          <h2>4. Sharing of Information</h2>
          <p>
            We do not sell your data. We only share information with:
          </p>
          <ul>
            <li>Clinicians providing care via Thymos Health</li>
            <li>Vetted technology vendors under strict confidentiality agreements</li>
            <li>Legal or regulatory authorities when required</li>
          </ul>
        </section>

        <section>
          <h2>5. Email Communication</h2>
          <p>
            We may contact you via email for scheduling, follow-ups, or personalized
            support. You may opt out of non-essential emails by writing to{" "}
            <a href="mailto:support@thymoshealth.com">support@thymoshealth.com</a>.
          </p>
        </section>

        <section>
          <h2>6. Third-Party Services</h2>
          <p>
            We may use services such as Stripe (payments) and Calendly
            (scheduling). These services operate under their own privacy
            policies and are selected for compliance and security.
          </p>
        </section>

        <section>
          <h2>7. Your Rights</h2>
          <p>
            You may request to access, correct, or delete your personal data. Contact
            us at{" "}
            <a href="mailto:support@thymoshealth.com">support@thymoshealth.com</a>{" "}
            to initiate a request.
          </p>
        </section>

        <section>
          <h2>8. Children’s Privacy</h2>
          <p>
            Our services are not intended for individuals under 18. We do not knowingly
            collect data from minors without guardian consent.
          </p>
        </section>

        <section>
          <h2>9. Updates to This Policy</h2>
          <p>
            This policy may be updated periodically. We will notify users by updating
            this page and revising the effective date.
          </p>
        </section>

        <section>
          <h2>10. Contact Us</h2>
          <p>
            For any privacy-related questions, reach out to:
            <br />
            Email:{" "}
            <a href="mailto:support@thymoshealth.com">support@thymoshealth.com</a>
            <br />
            Website: www.thymoshealth.com
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
