
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/components/AuthContext";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Index_Updated from "./pages/Index_Updated";
import NotFound from "./pages/NotFound";
import Tours from "./pages/tours";
import TourDetail from "./pages/TourDetail";
import TourZurichDetail from "./pages/tours/zurich/ZurichTourPage";
import TourAlpesDetail from "./pages/tours/alpes";
import TourAppenzellDetail from "./pages/tours/appenzell";
import TourPackDetail from "./pages/tours/pack";
import TourPersonalizado from "./pages/tours/personalizado";
import PersonalizadoPage from "./pages/tours/personalizado";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/contacto";
import ContactoPageEN from "./pages/contacto/index.en"; // English contact page
import Servicios from "./pages/servicios";
import ExperienciasEnSuiza from "./pages/experiencias";
import SobreNosotros from "./pages/sobre-nosotros";
import NuestroEquipo from "./pages/NuestroEquipo";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProfileEditPage from "./pages/profile/edit";
import AdminBlog from "./pages/admin/AdminBlog";
import AdminGaleria from "./pages/admin/AdminConfiguracion";
import AdminConfiguracion from "./pages/admin/AdminGaleria";
import ScrollToTop from "@/components/ScrollToTop";
import PoliticaPrivacidad from "./pages/PoliticaPrivacidad";
import TerminosCondiciones from "./pages/TerminosCondiciones";
import PoliticaCookies from "./pages/PoliticaCookies";
import FAQ from "./pages/FAQ";
import CookieConsent from "./components/CookieConsent";
import { useAuth } from "./components/AuthContext";
import MisReservas from "./pages/MisReservas";
import Carrito from "./pages/Carrito";
import PlaceholderPage from "./pages/PlaceholderPage";
import Flota from "./pages/flota";
import TransladosPage from "./pages/traslados/TransladosPage";
import FotografiasPage from "./pages/servicios/fotografias/FotografiasPage";
import GuiasPage from "./pages/servicios/guias/GuiasPage";
import Header from "./components/Header";
import SwissProgressBar from "./components/SwissProgressBar";
import SearchPage from "./pages/busqueda";
import Footer from "./components/Footer";
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Component to handle language detection from URL paths
const LanguageRouter = () => {
  const location = useLocation();
  const { i18n } = useTranslation();
  
  useEffect(() => {
    // Check if current path starts with /en
    const isEnglishPath = location.pathname.startsWith('/en');
    
    // Set language based on path
    if (isEnglishPath && i18n.language !== 'en') {
      i18n.changeLanguage('en');
    } else if (!isEnglishPath && i18n.language !== 'es') {
      i18n.changeLanguage('es');
    }
  }, [location.pathname, i18n]);
  
  return null;
};

const AppRoutes = () => {
  return (
    <>
      <LanguageRouter />
      <SwissProgressBar />
      <Header />
      <Routes>
        {/* Spanish Routes (Default) */}
        <Route path="/" element={<Index_Updated />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/tour/:tourId" element={<TourDetail />} />
        <Route path="/busqueda" element={<SearchPage />} />
        <Route path="/experiencias" element={<ExperienciasEnSuiza />} />
        <Route path="/testimonios" element={<Testimonios />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/nuestro-equipo" element={<NuestroEquipo />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/flota" element={<Flota />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/tours/zurich" element={<TourZurichDetail />} /> 
        <Route path="/tours/alpes" element={<TourAlpesDetail />} />
        <Route path="/tours/appenzell" element={<TourAppenzellDetail />} />
        <Route path="/tours/pack" element={<TourPackDetail />} />
        <Route path="/tours/personalizado" element={<PersonalizadoPage />} />
        <Route path="/tour/485042ff-9395-45ba-bae3-8f0926312733" element={<Navigate to="/tours/zurich" replace />} />
        <Route path="/tour/zurich" element={<Navigate to="/tours/zurich" replace />} />
        <Route path="/tour/alpes" element={<Navigate to="/tours/alpes" replace />} />
        <Route path="/tour/appenzell" element={<Navigate to="/tours/appenzell" replace />} />
        <Route path="/tour/pack" element={<Navigate to="/tours/pack" replace />} />
        <Route path="/tour/personalizado" element={<Navigate to="/tours/personalizado" replace />} />
        <Route path="/blog" element={<Navigate to="/experiencias" replace />} />
        <Route path="/blog/*" element={<Navigate to="/experiencias" replace />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/profile/edit" element={
          <ProtectedRoute>
            <ProfileEditPage />
          </ProtectedRoute>
        } />
        <Route path="/mis-reservas" element={
          <ProtectedRoute>
            <MisReservas />
          </ProtectedRoute>
        } />
        <Route path="/admin/blog" element={
          <ProtectedRoute>
            <AdminBlog />
          </ProtectedRoute>
        } />
        <Route path="/admin/galeria" element={
          <ProtectedRoute>
            <AdminGaleria />
          </ProtectedRoute>
        } />
        <Route path="/admin/configuracion" element={
          <ProtectedRoute>
            <AdminConfiguracion />
          </ProtectedRoute>
        } />
        <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
        <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
        <Route path="/politica-cookies" element={<PoliticaCookies />} />
        <Route path="/servicios/traslados" element={<TransladosPage />} />
        <Route path="/servicios/fotografias" element={<FotografiasPage />} />
        <Route path="/servicios/guias" element={<GuiasPage />} />
        
        {/* English Routes */}
        <Route path="/en" element={<Index_Updated />} />
        <Route path="/en/tours" element={<Tours />} />
        <Route path="/en/tour/:tourId" element={<TourDetail />} />
        <Route path="/en/busqueda" element={<SearchPage />} />
        <Route path="/en/experiencias" element={<ExperienciasEnSuiza />} />
        <Route path="/en/testimonios" element={<Testimonios />} />
        <Route path="/en/servicios" element={<Servicios />} />
        <Route path="/en/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/en/nuestro-equipo" element={<NuestroEquipo />} />
        <Route path="/en/contacto" element={<ContactoPageEN />} />
        <Route path="/en/login" element={<Login />} />
        <Route path="/en/carrito" element={<Carrito />} />
        <Route path="/en/flota" element={<Flota />} />
        <Route path="/en/faq" element={<FAQ />} />
        <Route path="/en/tours/zurich" element={<TourZurichDetail />} /> 
        <Route path="/en/tours/alpes" element={<TourAlpesDetail />} />
        <Route path="/en/tours/appenzell" element={<TourAppenzellDetail />} />
        <Route path="/en/tours/pack" element={<TourPackDetail />} />
        <Route path="/en/tours/personalizado" element={<PersonalizadoPage />} />
        <Route path="/en/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/en/profile/edit" element={
          <ProtectedRoute>
            <ProfileEditPage />
          </ProtectedRoute>
        } />
        <Route path="/en/mis-reservas" element={
          <ProtectedRoute>
            <MisReservas />
          </ProtectedRoute>
        } />
        <Route path="/en/politica-privacidad" element={<PoliticaPrivacidad />} />
        <Route path="/en/terminos-condiciones" element={<TerminosCondiciones />} />
        <Route path="/en/politica-cookies" element={<PoliticaCookies />} />
        <Route path="/en/servicios/traslados" element={<TransladosPage />} />
        <Route path="/en/servicios/fotografias" element={<FotografiasPage />} />
        <Route path="/en/servicios/guias" element={<GuiasPage />} />

        {/* Fallback for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <TooltipProvider>
            <ScrollToTop />
            <Toaster />
            <Sonner />
            <AppRoutes />
            <CookieConsent />
          </TooltipProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
