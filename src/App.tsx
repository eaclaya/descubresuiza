
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index_Updated";
import NotFound from "./pages/NotFound";
import PlaceholderPage from "./pages/PlaceholderPage";
import Servicios from "./pages/Servicios";
import { Toaster } from "./components/ui/toaster";
import PoliticaPrivacidad from "./pages/PoliticaPrivacidad";
import AIChatModal from "./components/chat/AIChatModal";
import ZurichTour from "./pages/tours/Zurich";
import Traslados from "./pages/servicios/Traslados";

// ScrollToTop component to reset scroll position on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/servicios/traslados" element={<Traslados />} />
        <Route path="/privacidad" element={<PoliticaPrivacidad />} />
        
        {/* Tour de Zurich */}
        <Route path="/zurich" element={<ZurichTour />} />
        
        {/* Placeholder routes for pages in development */}
        <Route path="/sobre-nosotros" element={<PlaceholderPage />} />
        <Route path="/contacto" element={<PlaceholderPage />} />
        <Route path="/flota" element={<PlaceholderPage />} />
        <Route path="/blog" element={<PlaceholderPage />} />
        <Route path="/tours" element={<PlaceholderPage />} />
        <Route path="/tours/:id" element={<PlaceholderPage />} />
        <Route path="/experiencias/:id" element={<PlaceholderPage />} />
        <Route path="/experiencias" element={<PlaceholderPage />} />
        <Route path="/carrito" element={<PlaceholderPage />} />
        <Route path="/terminos" element={<PlaceholderPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      
      {/* AI Chat Component */}
      <AIChatModal />
      
      {/* Toast notifications */}
      <Toaster />
    </Router>
  );
}

export default App;
