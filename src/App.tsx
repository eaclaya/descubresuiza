
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/components/AuthContext";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Index_Updated from "./pages/Index_Updated";
import NotFound from "./pages/NotFound";
import Tours from "./pages/Tours";
import TourDetail from "./pages/TourDetail";
import Contacto from "./pages/Contacto";
import Experiencias from "./pages/Experiencias";
import Servicios from "./pages/Servicios";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import SobreNosotros from "./pages/SobreNosotros";
import NuestroEquipo from "./pages/NuestroEquipo";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminBlog from "./pages/admin/AdminBlog";
import AdminGaleria from "./pages/admin/AdminGaleria";
import AdminConfiguracion from "./pages/admin/AdminConfiguracion";
import ScrollToTop from "./components/ScrollToTop";
import SwissProgressBar from "./components/SwissProgressBar";
import PoliticaPrivacidad from "./pages/PoliticaPrivacidad";
import TerminosCondiciones from "./pages/TerminosCondiciones";
import PoliticaCookies from "./pages/PoliticaCookies";
import FAQ from "./pages/FAQ";
import CookieConsent from "./components/CookieConsent";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <BrowserRouter>
            <ScrollToTop />
            <SwissProgressBar />
            <Toaster />
            <Sonner />
            <Routes>
              <Route path="/" element={<Index_Updated />} />
              <Route path="/tours" element={<Tours />} />
              <Route path="/tour/:tourId" element={<TourDetail />} />
              <Route path="/experiencias" element={<Experiencias />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:postId" element={<BlogPost />} />
              <Route path="/sobre-nosotros" element={<SobreNosotros />} />
              <Route path="/nuestro-equipo" element={<NuestroEquipo />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin/blog" element={<AdminBlog />} />
              <Route path="/admin/galeria" element={<AdminGaleria />} />
              <Route path="/admin/configuracion" element={<AdminConfiguracion />} />
              
              {/* Páginas de políticas y legales */}
              <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
              <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
              <Route path="/politica-cookies" element={<PoliticaCookies />} />
              <Route path="/faq" element={<FAQ />} />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            
            <CookieConsent />
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
