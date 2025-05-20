// index.tsx with auth-wrapped admin routes
import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import diseaseRoutes from "./routes/DiseaseRoutes.lazy";

import { HomepageDesktop } from "./screens/HomepageDesktop/HomepageDesktop";
import PrivacyPolicy from "./screens/Legal/PrivacyPolicy";
import TermsOfService from "./screens/Legal/TermsOfService";
import DynamicLandingPage from "./screens/Marketing/DynamicLandingPage";
import MarketingAdmin from "./screens/Admin/MarketingAdmin";
import CreateNewPages from "./screens/Admin/CreateNewPages";

import RequireAuth from "./components/Auth/RequireAuth";
import Login from "./components/Auth/Login";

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
          <Route path="/page/:slug" element={<DynamicLandingPage />} />
          <Route path="/login" element={<Login />} />
          {/* Protected Admin Routes */}
          <Route
            path="/admin/marketing"
            element={
              <RequireAuth>
                <MarketingAdmin />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/marketing/new"
            element={
              <RequireAuth>
                <CreateNewPages />
              </RequireAuth>
            }
          />
          <Route
            path="/admin/marketing/edit/:slug"
            element={
              <RequireAuth>
                <CreateNewPages />
              </RequireAuth>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  </StrictMode>
);
