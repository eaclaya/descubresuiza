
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
import Servicios from "./pages/servicios";
import ExperienciasEnSuiza from "./pages/experiencias";
import SobreNosotros from "./pages/sobre-nosotros";
import NuestroEquipo from "./pages/NuestroEquipo";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminBlog from "./pages/admin/AdminBlog";
import AdminGaleria from "./pages/admin/AdminGaleria";
import AdminConfiguracion from "./pages/admin/AdminConfiguracion";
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
import ConsultoriaPage from "./pages/servicios/consultoria/ConsultoriaPage";
import GuiasPage from "./pages/servicios/guias/GuiasPage";
import SwissProgressBar from "./components/SwissProgressBar";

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

const AppRoutes = () => {
  return (
    <>
      <SwissProgressBar />
      <Routes>
        <Route path="/" element={<Index_Updated />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/tour/:tourId" element={<TourDetail />} />
        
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
        
        {/* Rutas protegidas */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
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
        
        {/* Páginas de notificaciones y seguridad */}
        <Route path="/notificaciones" element={
          <ProtectedRoute>
            <PlaceholderPage 
              title="Notificaciones" 
              description="Aquí podrás ver todas tus notificaciones y configurar tus preferencias de comunicación." 
              icon="bell"
            />
          </ProtectedRoute>
        } />
        <Route path="/seguridad" element={
          <ProtectedRoute>
            <PlaceholderPage 
              title="Seguridad de la cuenta" 
              description="Administra la seguridad de tu cuenta y actualiza tus credenciales." 
              icon="shield"
            />
          </ProtectedRoute>
        } />
        <Route path="/profile/edit" element={
          <ProtectedRoute>
            <PlaceholderPage 
              title="Editar perfil" 
              description="Actualiza tu información personal y preferencias." 
              icon="user"
            />
          </ProtectedRoute>
        } />
        <Route path="/lealtad" element={
          <ProtectedRoute>
            <PlaceholderPage 
              title="Programa de Lealtad" 
              description="Conoce los beneficios de nuestro programa de lealtad y cómo conseguir más puntos." 
              icon="award"
            />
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
        <Route path="/servicios/consultoria" element={<ConsultoriaPage />} />
        <Route path="/servicios/guias" element={<GuiasPage />} />
        
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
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
