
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
import SecretDashboard from "./pages/admin/SecretDashboard";
import SuperDashboard from "./pages/admin/SuperDashboard";
import EmergencyDashboard from "./pages/admin/EmergencyDashboard";
import StealthDashboard from "./pages/admin/StealthDashboard";
import SecretAdminProvider from "./components/SecretAdminProvider";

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
    <>
      <SwissProgressBar />
      <Header />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/tour/:tourId" element={<TourDetail />} />
        
        {/* Página de búsqueda */}
        <Route path="/busqueda" element={<SearchPage />} />
        
        {/* Nueva sección Experiencias en Suiza en lugar de Blog */}
        <Route path="/experiencias" element={<ExperienciasEnSuiza />} />
        <Route path="/testimonios" element={<Testimonios />} />
        
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/nuestro-equipo" element={<NuestroEquipo />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/flota" element={<Flota />} />
        
        {/* Ruta para configuración de administrador */}
        <Route path="/admin-setup" element={<AdminSetup />} />
        
        {/* Rutas ultra-secretas de admin - SOLO accesibles con login correcto */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/secret-dashboard" element={
          <ProtectedRoute>
            <SecretDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/super-dashboard" element={
          <ProtectedRoute>
            <SuperDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/emergency-dashboard" element={
          <ProtectedRoute>
            <EmergencyDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/stealth-dashboard" element={
          <ProtectedRoute>
            <StealthDashboard />
          </ProtectedRoute>
        } />
        
        {/* Mover "FAQ" y "Testimonios" bajo "Sobre Nosotros" en la ruta pero mantener las rutas originales */}
        <Route path="/faq" element={<FAQ />} />
        <Route path="/testimonios" element={<Testimonios />} />
        
        {/* Rutas específicas de tours */}
        <Route path="/tours/zurich" element={<TourZurichDetail />} /> 
        <Route path="/tours/alpes" element={<TourAlpesDetail />} />
        <Route path="/tours/appenzell" element={<TourAppenzellDetail />} />
        <Route path="/tours/pack" element={<TourPackDetail />} />
        <Route path="/tours/personalizado" element={<PersonalizadoPage />} />
        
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
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/profile/edit" element={
          <ProtectedRoute>
            <ProfileEditPage />
          </ProtectedRoute>
        } />
        <Route path="/perfil" element={<Navigate to="/dashboard" replace />} />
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
        <Route path="/admin/quotes" element={
          <ProtectedRoute>
            <AdminQuotes />
          </ProtectedRoute>
        } />
        
        {/* Páginas de políticas y legales */}
        <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
        <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
        <Route path="/politica-cookies" element={<PoliticaCookies />} />
        <Route path="/faq" element={<FAQ />} />

        {/* Rutas de submenu para servicios con páginas específicas */}
        <Route path="/servicios/traslados" element={<TransladosPage />} />
        <Route path="/servicios/fotografias" element={<FotografiasPage />} />
        <Route path="/servicios/guias" element={<GuiasPage />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <TooltipProvider>
            <SecretAdminProvider>
              <ScrollToTop />
              <Toaster />
              <Sonner />
              <AppRoutes />
              <CookieConsent />
            </SecretAdminProvider>
          </TooltipProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
