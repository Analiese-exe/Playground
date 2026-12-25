import { Navigate, Route, Routes } from "react-router-dom";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { usePageNavigation } from "@/hooks/usePageNavigation";
import { useTheme } from "@/hooks/useTheme";
import { HomePage } from "@/pages/HomePage";
import { ProjectPage } from "@/pages/ProjectPage";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  usePageNavigation();

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/aegis.html" element={<Navigate to="/projects/aegis" replace />} />
        <Route path="/projects/kora" element={<Navigate to="/projects/aegis" replace />} />
        <Route path="/projects/kora.html" element={<Navigate to="/projects/aegis" replace />} />
        <Route path="/projects/:projectSlug" element={<ProjectPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}
