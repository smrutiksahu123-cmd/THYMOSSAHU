// src/screens/Legal/TermsOfService.tsx
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";

import "./TermsOfService.css";

const TermsOfService = (): React.JSX.Element => {
  return (
    <>
      <Navbar />
      <div className="terms-container">
        <h1>Terms of Service</h1>
        <p className="effective-date">Effective Date: May 16, 2025</p>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using the services of Thymos Health Inc.
            (“Thymos Health,” “we,” “us,” or “our”), including our website,
            mobile applications, and AI-powered coach (collectively, the
            “Services”), you agree to be bound by these Terms of Service
            (“Terms”). If you do not agree, do not access or use the Services.
          </p>
        </section>

        <section>
          <h2>2. Description of Services</h2>
          <p>
            Thymos Health provides telehealth services for autoimmune and
            chronic conditions through licensed clinicians and health coaches,
            who may be direct employees or affiliated providers. Services may
            include consultations, medical evaluations, treatment planning,
            prescription of medications (where legally permitted), and
            lifestyle coaching (e.g., diet, exercise, wellness). Some content
            may be delivered via our AI coach.
          </p>
        </section>

        <section>
          <h2>3. Medical Advice and Prescriptions</h2>
          <p>
            Our licensed clinicians may diagnose, treat, and prescribe
            medications when appropriate. Controlled substances and certain
            medications may be restricted based on federal and state laws.
            Medical advice provided via the Services is based on clinical
            judgment and applicable standards of care.
          </p>
        </section>

        <section>
          <h2>4. AI Guidance</h2>
          <p>
            The AI coach may offer educational or motivational content related
            to symptoms, wellness, and behavior change. These suggestions do
            not replace the advice of licensed healthcare providers. You
            should always consult a clinician before making significant health
            decisions.
          </p>
        </section>

        <section>
          <h2>5. Informed Consent</h2>
          <p>
            By using Thymos Health’s Services, you consent to receiving medical
            care via telehealth. You understand the risks and benefits of
            virtual care, including limitations in physical examination,
            potential delays in care, and the ability to stop using services
            at any time.
          </p>
        </section>

        <section>
          <h2>6. Subscription and Billing</h2>
          <p>
            Certain Services may require a subscription. Details regarding
            pricing, billing frequency, and cancellation will be disclosed at
            the time of signup. You authorize Thymos Health to charge your
            preferred payment method as agreed upon at checkout.
          </p>
        </section>

        <section>
          <h2>7. HIPAA and Privacy</h2>
          <p>
            We protect your personal health information in accordance with the
            Health Insurance Portability and Accountability Act (HIPAA). Our
            <a href="/privacy-policy"> Privacy Policy</a> describes how we
            collect, store, and use your data.
          </p>
        </section>

        <section>
          <h2>8. Communication</h2>
          <p>
            You may receive emails, text messages, push notifications, or
            other communications regarding your care, appointments, or
            account. Standard carrier charges may apply. You may opt out of
            non-essential notifications.
          </p>
        </section>

        <section>
          <h2>9. User Responsibilities</h2>
          <p>
            You agree not to use the Services for unlawful purposes, misrepresent
            your identity, or misuse health advice. You must be 18 years or older
            to use Thymos Health.
          </p>
        </section>

        <section>
          <h2>10. Intellectual Property</h2>
          <p>
            All content, software, branding, and design elements are the property
            of Thymos Health Inc. or its licensors. Unauthorized use is prohibited.
          </p>
        </section>

        <section>
          <h2>11. Limitation of Liability</h2>
          <p>
            Thymos Health is not liable for indirect or incidental damages arising
            from the use of our Services. Your use of the Services is at your own
            risk and subject to availability.
          </p>
        </section>

        <section>
          <h2>12. Governing Law</h2>
          <p>
            These Terms are governed by the laws of the State of California.
            Medical services will follow the laws and regulations of the state
            in which the patient receives care.
          </p>
        </section>

        <section>
          <h2>13. Modifications</h2>
          <p>
            We may update these Terms at any time. Changes will be posted on
            this page. Continued use of the Services after updates indicates
            your agreement to the revised Terms.
          </p>
        </section>

        <section>
          <h2>14. Contact Us</h2>
          <p>
            For any questions regarding these Terms, email us at{" "}
            <a href="mailto:support@thymoshealth.com">support@thymoshealth.com</a>.
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default TermsOfService;
