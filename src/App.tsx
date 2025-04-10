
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
import TourPersonalizado from "./pages/TourPersonalizado";
import PersonalizadoPage from "./pages/tours/personalizado";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/contacto";
import Servicios from "./pages/servicios";
import Blog from "./pages/blog";
import BlogPost from "./pages/BlogPost";
import SobreNosotros from "./pages/sobre-nosotros";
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
import { useAuth } from "@/components/AuthContext";
import MisReservas from "./pages/MisReservas";
import Carrito from "./pages/Carrito";
import PlaceholderPage from "./pages/PlaceholderPage";
import Flota from "./pages/flota";
import InspiracionViaje from "./pages/inspiracion";
import InspiracionArticulo from "./pages/inspiracion/InspiracionArticulo";
import ZurichInspiracion from "./pages/inspiracion/ZurichInspiracion";
import AlpesInspiracion from "./pages/inspiracion/AlpesInspiracion";
import LagosSuizosInspiracion from "./pages/inspiracion/LagosSuizosInspiracion";
import TrenesPanoramicosInspiracion from "./pages/inspiracion/TrenesPanoramicosInspiracion";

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
    <Routes>
      <Route path="/" element={<Index_Updated />} />
      <Route path="/tours" element={<Tours />} />
      <Route path="/tour/:tourId" element={<TourDetail />} />
      
      {/* Rutas de Inspiración de Viaje */}
      <Route path="/inspiracion" element={<InspiracionViaje />} />
      <Route path="/inspiracion/:articleId" element={<InspiracionArticulo />} />
      <Route path="/inspiracion/zurich" element={<ZurichInspiracion />} />
      <Route path="/inspiracion/alpes" element={<AlpesInspiracion />} />
      <Route path="/inspiracion/lagos" element={<LagosSuizosInspiracion />} />
      <Route path="/inspiracion/trenes" element={<TrenesPanoramicosInspiracion />} />
      
      <Route path="/testimonios" element={<Testimonios />} />
      
      {/* Redireccionar /experiencias a /inspiracion */}
      <Route path="/experiencias" element={<Navigate to="/inspiracion" replace />} />
      <Route path="/experiencias/*" element={<Navigate to="/inspiracion" replace />} />
      
      {/* Redirección específica de subpáginas de experiencias a inspiración */}
      <Route path="/experiencias/paisajes" element={<Navigate to="/inspiracion/alpes" replace />} />
      <Route path="/experiencias/lagos" element={<Navigate to="/inspiracion/lagos" replace />} />
      <Route path="/experiencias/trenes" element={<Navigate to="/inspiracion/trenes" replace />} />
      <Route path="/experiencias/gastronomia" element={<Navigate to="/inspiracion" replace />} />
      <Route path="/experiencias/invierno" element={<Navigate to="/inspiracion/alpes" replace />} />
      <Route path="/experiencias/ciudades" element={<Navigate to="/inspiracion/zurich" replace />} />
      
      {/* Redireccion para la ruta /appenzell -> /tours/appenzell */}
      <Route path="/appenzell" element={<Navigate to="/tours/appenzell" replace />} />
      
      <Route path="/servicios" element={<Servicios />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:postId" element={<BlogPost />} />
      <Route path="/sobre-nosotros" element={<SobreNosotros />} />
      <Route path="/nuestro-equipo" element={<NuestroEquipo />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/login" element={<Login />} />
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/flota" element={<Flota />} />
      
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
      
      {/* Páginas de políticas y legales */}
      <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
      <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
      <Route path="/politica-cookies" element={<PoliticaCookies />} />
      <Route path="/faq" element={<FAQ />} />

      {/* Rutas de submenu para servicios con páginas placeholder */}
      <Route path="/servicios/traslados" element={<PlaceholderPage />} />
      <Route path="/servicios/guias" element={<PlaceholderPage />} />
      <Route path="/servicios/fotografias" element={<PlaceholderPage />} />
      <Route path="/servicios/consultoria" element={<PlaceholderPage />} />
      
      {/* Ruta comodín que captura cualquier ruta no definida */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <TooltipProvider>
            <ScrollToTop />
            <SwissProgressBar />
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
