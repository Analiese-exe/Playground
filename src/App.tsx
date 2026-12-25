import { Navigate, Route, Routes } from "react-router-dom";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { usePageNavigation } from "@/hooks/usePageNavigation";
import { HomePage } from "@/pages/HomePage";
import { ProjectPage } from "@/pages/ProjectPage";
import { ResumePage } from "@/pages/ResumePage";

export default function App() {
  usePageNavigation();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/projects/kora" element={<Navigate to="/projects/aegis" replace />} />
        <Route path="/projects/:projectSlug" element={<ProjectPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}
