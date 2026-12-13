import SemanticContactSection from "./components/SemanticContactSection";
import ApplicationPage from "./pages/ApplicationPage";
import { ConstructionHub, ConstructionDetail } from "./pages/ConstructionPages";
import { CONSTRUCTION_BASE } from "./construction-content";
import CoverageHub from "./pages/CoverageHub";
import RadiusHub from "./pages/RadiusHub";
import { RADIUS_PATH } from "./coverage-radius";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NeighborhoodGuide from "./pages/NeighborhoodGuide";
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Home from "./pages/Home";
import LocationPage from "./pages/LocationPage";
import ServicePage from "./pages/ServicePage";
import NotFound from "./pages/NotFound";

// ScrollToTop component for route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    document.querySelector(".app-scroll")?.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

/**
 * O Router NÃO fica aqui: index.tsx usa BrowserRouter (cliente) e
 * entry-server.tsx usa StaticRouter (pré-renderização/SSG).
 */
const App: React.FC = () => {
  return (
    <div className="app-scroll font-sans text-gray-800 antialiased flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/cidade/:locationName"
            element={<LocationPage type="city" />}
          />
          <Route
            path="/bairro/:locationName"
            element={<LocationPage type="neighborhood" />}
          />
          <Route
            path="/bairro/:municipality/:neighborhood"
            element={<NeighborhoodGuide />}
          />
          <Route path="/servicos/:serviceName" element={<ServicePage />} />
          <Route path={CONSTRUCTION_BASE} element={<ConstructionHub />} />
          <Route path={`${CONSTRUCTION_BASE}/:constructionName`} element={<ConstructionDetail />} />
          <Route
            path="/aplicacoes/:applicationName"
            element={<ApplicationPage />}
          />
          <Route path="/atendimento" element={<CoverageHub />} />
          <Route path={RADIUS_PATH} element={<RadiusHub />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:postSlug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <SemanticContactSection />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default App;
