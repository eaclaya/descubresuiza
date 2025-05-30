import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/components/AuthContext";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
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
import AdminQuotes from "./pages/admin/AdminQuotes";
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
import AdminSetup from "./pages/admin/AdminSetup";
import AdminDashboard from "./pages/admin/AdminDashboard";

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
    return <Navigate to="/" replace />;
  }
  
  return children;
};

import { AdminProtectedRoute } from "./components/security/AdminProtectedRoute";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const AppRoutes = () => {
  return (
    <div className="min-h-screen w-full">
      <SwissProgressBar />
      <Header />
      <Routes>
        {/* Homepage sin offset */}
        <Route path="/" element={<Index />} />
        
        {/* Otras páginas con offset del header */}
        <Route path="/tours" element={<div className="page-with-header-offset"><Tours /></div>} />
        <Route path="/tour/:tourId" element={<div className="page-with-header-offset"><TourDetail /></div>} />
        
        {/* Página de búsqueda */}
        <Route path="/busqueda" element={<div className="page-with-header-offset"><SearchPage /></div>} />
        
        {/* Nueva sección Experiencias en Suiza en lugar de Blog */}
        <Route path="/experiencias" element={<div className="page-with-header-offset"><ExperienciasEnSuiza /></div>} />
        <Route path="/testimonios" element={<div className="page-with-header-offset"><Testimonios /></div>} />
        
        <Route path="/servicios" element={<div className="page-with-header-offset"><Servicios /></div>} />
        <Route path="/sobre-nosotros" element={<div className="page-with-header-offset"><SobreNosotros /></div>} />
        <Route path="/nuestro-equipo" element={<div className="page-with-header-offset"><NuestroEquipo /></div>} />
        <Route path="/contacto" element={<div className="page-with-header-offset"><Contacto /></div>} />
        <Route path="/login" element={<div className="page-with-header-offset"><Login /></div>} />
        <Route path="/carrito" element={<div className="page-with-header-offset"><Carrito /></div>} />
        <Route path="/flota" element={<div className="page-with-header-offset"><Flota /></div>} />
        
        {/* Ruta para configuración de administrador */}
        <Route path="/admin-setup" element={<div className="page-with-header-offset"><AdminSetup /></div>} />
        
        {/* Ruta segura de admin */}
        <Route path="/admin/dashboard" element={
          <div className="page-with-header-offset">
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          </div>
        } />
        
        {/* Mover "FAQ" y "Testimonios" bajo "Sobre Nosotros" en la ruta pero mantener las rutas originales */}
        <Route path="/faq" element={<div className="page-with-header-offset"><FAQ /></div>} />
        <Route path="/testimonios" element={<div className="page-with-header-offset"><Testimonios /></div>} />
        
        {/* Rutas específicas de tours */}
        <Route path="/tours/zurich" element={<div className="page-with-header-offset"><TourZurichDetail /></div>} /> 
        <Route path="/tours/alpes" element={<div className="page-with-header-offset"><TourAlpesDetail /></div>} />
        <Route path="/tours/appenzell" element={<div className="page-with-header-offset"><TourAppenzellDetail /></div>} />
        <Route path="/tours/pack" element={<div className="page-with-header-offset"><TourPackDetail /></div>} />
        <Route path="/tours/personalizado" element={<div className="page-with-header-offset"><PersonalizadoPage /></div>} />
        
        {/* Redireccionamiento de la ruta antigua a la nueva */}
        <Route path="/tour/485042ff-9395-45ba-bae3-8f0926312733" element={<Navigate to="/tours/zurich" replace />} />
        <Route path="/tour/zurich" element={<Navigate to="/tours/zurich" replace />} />
        <Route path="/tour/alpes" element={<Navigate to="/tours/alpes" replace />} />
        <Route path="/tour/appenzell" element={<Navigate to="/tours/appenzell" replace />} />
        <Route path="/tour/pack" element={<Navigate to="/tours/pack" replace />} />
        <Route path="/tour/personalizado" element={<Navigate to="/tours/personalizado" replace />} />
        
        {/* Redireccionamiento de la ruta de blog a experiencias */}
        <Route path="/blog" element={<Navigate to="/experiencias" replace />} />
        <Route path="/blog/*" element={<Navigate to="/experiencias" replace />} />
        
        {/* Rutas de perfil y dashboard */}
        <Route path="/dashboard" element={
          <div className="page-with-header-offset">
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          </div>
        } />
        <Route path="/profile/edit" element={
          <div className="page-with-header-offset">
            <ProtectedRoute>
              <ProfileEditPage />
            </ProtectedRoute>
          </div>
        } />
        <Route path="/perfil" element={<Navigate to="/dashboard" replace />} />
        <Route path="/mis-reservas" element={
          <div className="page-with-header-offset">
            <ProtectedRoute>
              <MisReservas />
            </ProtectedRoute>
          </div>
        } />
        <Route path="/admin/blog" element={
          <div className="page-with-header-offset">
            <AdminProtectedRoute>
              <AdminBlog />
            </AdminProtectedRoute>
          </div>
        } />
        <Route path="/admin/galeria" element={
          <div className="page-with-header-offset">
            <AdminProtectedRoute>
              <AdminGaleria />
            </AdminProtectedRoute>
          </div>
        } />
        <Route path="/admin/configuracion" element={
          <div className="page-with-header-offset">
            <AdminProtectedRoute>
              <AdminConfiguracion />
            </AdminProtectedRoute>
          </div>
        } />
        <Route path="/admin/quotes" element={
          <div className="page-with-header-offset">
            <AdminProtectedRoute>
              <AdminQuotes />
            </AdminProtectedRoute>
          </div>
        } />
        
        {/* Páginas de políticas y legales */}
        <Route path="/politica-privacidad" element={<div className="page-with-header-offset"><PoliticaPrivacidad /></div>} />
        <Route path="/terminos-condiciones" element={<div className="page-with-header-offset"><TerminosCondiciones /></div>} />
        <Route path="/politica-cookies" element={<div className="page-with-header-offset"><PoliticaCookies /></div>} />
        <Route path="/faq" element={<div className="page-with-header-offset"><FAQ /></div>} />

        {/* Rutas de submenu para servicios con páginas específicas */}
        <Route path="/servicios/traslados" element={<div className="page-with-header-offset"><TransladosPage /></div>} />
        <Route path="/servicios/fotografias" element={<div className="page-with-header-offset"><FotografiasPage /></div>} />
        <Route path="/servicios/guias" element={<div className="page-with-header-offset"><GuiasPage /></div>} />
        
        <Route path="*" element={<div className="page-with-header-offset"><NotFound /></div>} />
      </Routes>
    </div>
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
