import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {HomepageDesktop} from "./screens/HomepageDesktop/HomepageDesktop";
import MemberArea from "./screens/MemberArea/MemberArea"; // New Member Area Page
import "./index.css";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<HomepageDesktop />} />
        <Route path="/member" element={<MemberArea />} />
      </Routes>
    </Router>
  </StrictMode>
);
