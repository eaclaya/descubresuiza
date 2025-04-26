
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
import { ChatBot } from "./components/chat/ChatBot";
import Footer from "./components/Footer";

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

// Componente layout que incluye Header y Footer comunes
const MainLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Header />
    <SwissProgressBar />
    {children}
    <ChatBot />
    <Footer />
  </>
);

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={
          <MainLayout>
            <Index_Updated />
          </MainLayout>
        } />
        <Route path="/tours" element={
          <MainLayout>
            <Tours />
          </MainLayout>
        } />
        <Route path="/tour/:tourId" element={
          <MainLayout>
            <TourDetail />
          </MainLayout>
        } />
        <Route path="/experiencias" element={
          <MainLayout>
            <ExperienciasEnSuiza />
          </MainLayout>
        } />
        <Route path="/testimonios" element={
          <MainLayout>
            <Testimonios />
          </MainLayout>
        } />
        <Route path="/servicios" element={
          <MainLayout>
            <Servicios />
          </MainLayout>
        } />
        <Route path="/sobre-nosotros" element={
          <MainLayout>
            <SobreNosotros />
          </MainLayout>
        } />
        <Route path="/nuestro-equipo" element={
          <MainLayout>
            <NuestroEquipo />
          </MainLayout>
        } />
        <Route path="/contacto" element={
          <MainLayout>
            <Contacto />
          </MainLayout>
        } />
        <Route path="/login" element={
          <MainLayout>
            <Login />
          </MainLayout>
        } />
        <Route path="/carrito" element={
          <MainLayout>
            <Carrito />
          </MainLayout>
        } />
        <Route path="/flota" element={
          <MainLayout>
            <Flota />
          </MainLayout>
        } />
        <Route path="/faq" element={
          <MainLayout>
            <FAQ />
          </MainLayout>
        } />
        
        <Route path="/tours/zurich" element={
          <MainLayout>
            <TourZurichDetail />
          </MainLayout>
        } />
        <Route path="/tours/alpes" element={
          <MainLayout>
            <TourAlpesDetail />
          </MainLayout>
        } />
        <Route path="/tours/appenzell" element={
          <MainLayout>
            <TourAppenzellDetail />
          </MainLayout>
        } />
        <Route path="/tours/pack" element={
          <MainLayout>
            <TourPackDetail />
          </MainLayout>
        } />
        <Route path="/tours/personalizado" element={
          <MainLayout>
            <PersonalizadoPage />
          </MainLayout>
        } />
        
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
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/profile/edit" element={
          <ProtectedRoute>
            <MainLayout>
              <ProfileEditPage />
            </MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/mis-reservas" element={
          <ProtectedRoute>
            <MainLayout>
              <MisReservas />
            </MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/blog" element={
          <ProtectedRoute>
            <MainLayout>
              <AdminBlog />
            </MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/galeria" element={
          <ProtectedRoute>
            <MainLayout>
              <AdminGaleria />
            </MainLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/configuracion" element={
          <ProtectedRoute>
            <MainLayout>
              <AdminConfiguracion />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/politica-privacidad" element={
          <MainLayout>
            <PoliticaPrivacidad />
          </MainLayout>
        } />
        <Route path="/terminos-condiciones" element={
          <MainLayout>
            <TerminosCondiciones />
          </MainLayout>
        } />
        <Route path="/politica-cookies" element={
          <MainLayout>
            <PoliticaCookies />
          </MainLayout>
        } />
        
        <Route path="/servicios/traslados" element={
          <MainLayout>
            <TransladosPage />
          </MainLayout>
        } />
        <Route path="/servicios/fotografias" element={
          <MainLayout>
            <FotografiasPage />
          </MainLayout>
        } />
        <Route path="/servicios/guias" element={
          <MainLayout>
            <GuiasPage />
          </MainLayout>
        } />
        
        <Route path="*" element={
          <MainLayout>
            <NotFound />
          </MainLayout>
        } />
      </Routes>
      <CookieConsent />
    </>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AppRoutes />
          </TooltipProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
