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
        <p className="last-updated">Last Updated: January 10, 2026</p>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            These Terms of Service & Patient Agreement ("Terms") govern your access to and use of the Thymos Health website, iOS mobile application, AI-powered features, and related services (collectively, the "Services").
            By creating an account, downloading or using the mobile application or website, scheduling an appointment, submitting intake forms, or otherwise accessing the Services, you affirmatively agree to be bound by these Terms.
          </p>
        </section>

        <section>
          <h2>2. Parties and Relationship</h2>
          <p>
            Thymos Provider Group, PC ("Provider Group") is the professional medical corporation that delivers all licensed medical services via telemedicine.
            Thymos Health, Inc. ("Technology Company") provides the technology platform and administrative support only.
            Medical services are provided exclusively by the Provider Group, not by Thymos Health, Inc. Use of the platform alone does not create a doctor–patient relationship with the Technology Company.
          </p>
        </section>

        <section>
          <h2>3. Description of Services</h2>
          <p>
            Services may include telehealth evaluations, laboratory results interpretations, personalized care planning, prescriptions issued by licensed clinicians where legally permitted, education, wellness coaching, and care navigation. No guarantee of cure, remission, or specific clinical outcome is made.
          </p>
        </section>

        <section>
          <h2>4. Not for Emergencies</h2>
          <p>
            Thymos Health is not an emergency service. If you believe you are experiencing a medical emergency, immediately call 911 or go to the nearest emergency department.
          </p>
        </section>

        <section>
          <h2>5. Eligibility and Location</h2>
          <p>
            You must be at least 18 years old (or meet state minor-consent rules in your state) and be physically located in a U.S. jurisdiction where telehealth is permitted.
            The Provider Group may restrict, deny, or discontinue services for clinical, regulatory, or safety reasons in any jurisdiction.
          </p>
        </section>

        <section>
          <h2>6. Informed Consent for Telehealth</h2>
          <p>
            You consent to receiving care via telemedicine and acknowledge the risks and limitations of virtual care.
          </p>
        </section>

        <section>
          <h2>7. AI Tools Disclaimer</h2>
          <p>
            AI features provide educational and motivational information only and do not diagnose, prescribe, or replace licensed medical judgment.
          </p>
        </section>

        <section>
          <h2>8. Prescriptions</h2>
          <p>
            Prescriptions may be issued at the sole clinical discretion of licensed providers and are subject to state and federal law. No prescription is guaranteed.
          </p>
        </section>

        <section>
          <h2>9. Subscriptions and Billing</h2>
          <p>
            Certain Services require payment or subscription. If purchased via Apple In-App Purchase, charges are billed to your Apple ID and managed through App Store settings. Apple is not responsible for medical care.
            You are financially responsible for:
          </p>
          <ul>
            <li>Copays, deductibles, and coinsurance</li>
            <li>Non-covered or denied services</li>
            <li>Cash-pay visits, subscriptions, labs, diagnostics</li>
            <li>Late-cancel or no-show fees (where permitted by law)</li>
          </ul>
          <p>
            Charges will occur only for services you expressly authorized or that are permitted by applicable law. Thymos does not guarantee insurance reimbursement.
          </p>
        </section>

        <section>
          <h2>10. Communications</h2>
          <p>
            You consent to receive communications related to your care or account. Standard carrier rates may apply.
          </p>
        </section>

        <section>
          <h2>11. User Responsibilities</h2>
          <p>
            You agree to provide accurate information and not misuse the Services.
            You agree not to:
          </p>
          <ul>
            <li>Misrepresent your identity or location</li>
            <li>Use the Services for unlawful purposes</li>
            <li>Rely on the platform for emergency care</li>
            <li>Share access credentials</li>
          </ul>
        </section>

        <section>
          <h2>12. Intellectual Property</h2>
          <p>
            All platform content, trademarks, and software are owned by Thymos Health, Inc. or its licensors. Unauthorized use is prohibited.
          </p>
        </section>

        <section>
          <h2>13. Disclaimer of Warranties</h2>
          <p>
            Services are provided "as is" and "as available." To the maximum extent permitted by law, all warranties, express or implied, are disclaimed.
          </p>
        </section>

        <section>
          <h2>14. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, Thymos Health, Inc. and the Provider Group shall not be liable for indirect, incidental, or consequential damages. Liability is limited to the amount paid by you in the prior twelve (12) months, except where prohibited by law.
          </p>
        </section>

        <section>
          <h2>15. Indemnification</h2>
          <p>
            You agree to indemnify Thymos Health, Inc. and the Provider Group for claims arising from your conduct, your misuse of the Services, inaccurate or misleading information you provided, failure to follow care instructions, or violation of law, but excluding provider malpractice or gross negligence.
          </p>
        </section>

        <section>
          <h2>16. Dispute Resolution & Arbitration</h2>
          <p>
            Disputes shall be resolved by binding individual arbitration administered by JAMS under the Federal Arbitration Act, with venue in Marin County, California. You waive the right to a jury trial and class actions. You may opt out of arbitration within 30 days by emailing{" "}
            <a href="mailto:legal@thymoshealth.com">legal@thymoshealth.com</a>.
          </p>
        </section>

        <section>
          <h2>17. Termination</h2>
          <p>
            You may terminate your account at any time via the app or by contacting{" "}
            <a href="mailto:support@thymoshealth.com">support@thymoshealth.com</a>. Outstanding payment obligations remain due.
          </p>
        </section>

        <section>
          <h2>18. Governing Law</h2>
          <p>
            These Terms are governed by California law, except where medical services are governed by the laws of the state where care is delivered.
          </p>
        </section>

        <section>
          <h2>19. Apple-Specific Disclaimers</h2>
          <p>
            These Terms are between you and Thymos Health, Inc., not Apple. Apple is not responsible for the Services and is a third-party beneficiary of these Terms.
          </p>
        </section>

        <section>
          <h2>20. Modifications</h2>
          <p>
            These Terms may be updated from time to time. Continued use of the Services after changes constitutes acceptance.
          </p>
        </section>

        <section>
          <h2>21. Contact</h2>
          <p>
            <a href="mailto:support@thymoshealth.com">support@thymoshealth.com</a> | <a href="mailto:legal@thymoshealth.com">legal@thymoshealth.com</a>
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default TermsOfService;
