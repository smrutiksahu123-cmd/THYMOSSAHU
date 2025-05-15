// index.tsx with lazy-loaded routes (HomepageDesktop eagerly loaded)
import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import diseaseRoutes from "./routes/DiseaseRoutes.lazy";

import { HomepageDesktop } from "./screens/HomepageDesktop/HomepageDesktop";
import PrivacyPolicy from "./screens/Legal/PrivacyPolicy";
import TermsOfService from "./screens/Legal/TermsOfService";
const MemberArea = lazy(() => import("./screens/MemberArea/MemberArea"));
const HowWeWork = lazy(() => import("./screens/HowWeWork/HowWeWork"));
const DiseaseList = lazy(() => import("./screens/Diseases/DiseaseList"));
const OurApproach = lazy(() => import("./screens/OurApproach/OurApproach"));
const AboutUs = lazy(() => import("./screens/AboutUs/AboutUs"));

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          {diseaseRoutes}
          <Route path="/" element={<HomepageDesktop />} />
          <Route path="/member" element={<MemberArea />} />
          <Route path="/how-we-work" element={<HowWeWork />} />
          <Route path="/our-approach" element={<OurApproach />} />
          <Route path="/conditions" element={<DiseaseList />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
        </Routes>
      </Suspense>
    </Router>
  </StrictMode>
);
