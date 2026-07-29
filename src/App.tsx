import { useEffect } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from '@/components/AuthContext';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import HeaderV2 from './components/HeaderV2';
import SwissProgressBar from './components/SwissProgressBar';
import Index from './pages/Index';
import NotFound from './pages/NotFound';
import Tours from './pages/tours';
import TourDetailPage from './pages/tours/TourDetailPage';
import IndexV2 from './pages/IndexV2';
import IndexV3 from './pages/IndexV3';
import TourDetailPageV2 from './pages/tours/TourDetailPageV2';
import WhatsAppFloat from './components/chat/WhatsAppFloat';
import Testimonios from './pages/Testimonios';
import Contacto from './pages/contacto';
import Servicios from './pages/servicios';
import ExperienciasEnSuiza from './pages/experiencias';
import SobreNosotros from './pages/sobre-nosotros';
// import NuestroEquipo from "./pages/NuestroEquipo"; // Temporalmente oculto
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProfileEditPage from './pages/profile/edit';
import AdminBlog from './pages/admin/AdminBlog';
import AdminGaleria from './pages/admin/AdminConfiguracion';
import AdminConfiguracion from './pages/admin/AdminGaleria';
import AdminQuotes from './pages/admin/AdminQuotes';
import ScrollToTop from '@/components/ScrollToTop';
import PoliticaPrivacidad from './pages/PoliticaPrivacidad';
import TerminosCondiciones from './pages/TerminosCondiciones';
import PoliticaCookies from './pages/PoliticaCookies';
import FAQ from './pages/FAQ';
import CookieConsent from './components/CookieConsent';
import { useAuth } from './components/AuthContext';
import Bookings from './pages/Bookings';
import Cart from './pages/Cart';
import PlaceholderPage from './pages/PlaceholderPage';
import Flota from './pages/flota';
import TransladosPage from './pages/traslados/TransladosPage';
import FotografiasPage from './pages/servicios/fotografias/FotografiasPage';
import GuiasPage from './pages/servicios/guias/GuiasPage';
import SearchPage from './pages/busqueda';
import AdminSetup from './pages/admin/AdminSetup';
import AdminDashboard from './pages/admin/AdminDashboard';
import SecureAdminDashboard from './pages/admin/SecureAdminDashboard';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentCanceled from './pages/PaymentCanceled';
import OrderLookup from './pages/OrderLookup';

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

const AdminRedirect = () => {
  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:8082/api/v1';
    // Dynamically build the admin URL by replacing /api/v1 with /admin
    const adminUrl = apiBase.replace(/\/api\/v1\/?$/, '/admin');
    window.location.href = adminUrl;
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
    </div>
  );
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
});

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<IndexV3 />} />
      <Route path="/tours" element={<Tours />} />
      {/* Dynamic tour detail page - fetches data from API */}
      <Route path="/tours/:slug" element={<TourDetailPageV2 />} />
      
      {/* V2/V3 Interactive Scroll Journey routes */}
      <Route path="/v2" element={<IndexV3 />} />
      <Route path="/v2/tours/:slug" element={<TourDetailPageV2 />} />
      <Route path="/v3" element={<IndexV3 />} />

      {/* V2 Versions of pages */}
      <Route path="/v2/tours" element={<Tours />} />
      <Route path="/v2/servicios" element={<Servicios />} />
      <Route path="/v2/servicios/faq" element={<FAQ />} />
      <Route path="/v2/faq" element={<Navigate to="/v2/servicios/faq" replace />} />
      <Route path="/v2/servicios/flota" element={<Flota />} />
      <Route path="/v2/flota" element={<Navigate to="/v2/servicios/flota" replace />} />
      <Route path="/v2/servicios/traslados" element={<TransladosPage />} />
      <Route path="/v2/servicios/fotografias" element={<FotografiasPage />} />
      <Route path="/v2/servicios/guias" element={<GuiasPage />} />
      <Route path="/v2/contacto" element={<Contacto />} />
      <Route path="/v2/testimonios" element={<Testimonios />} />
      <Route path="/v2/experiencias" element={<ExperienciasEnSuiza />} />
      <Route path="/v2/terminos-condiciones" element={<TerminosCondiciones />} />
      <Route path="/v2/politica-privacidad" element={<PoliticaPrivacidad />} />
      <Route path="/v2/politica-cookies" element={<PoliticaCookies />} />
      {/* Legacy redirects from old /tour/:id routes */}
      <Route path="/tour/485042ff-9395-45ba-bae3-8f0926312733" element={<Navigate to="/tours/zurich" replace />} />
      <Route path="/tour/:tourId" element={<Navigate to="/tours/:tourId" replace />} />
      {/* Página de búsqueda */}
      <Route path="/busqueda" element={<SearchPage />} />
      {/* Nueva sección Experiencias en Suiza en lugar de Blog */}
      <Route path="/experiencias" element={<ExperienciasEnSuiza />} />
      <Route path="/testimonios" element={<Testimonios />} />
      <Route path="/servicios" element={<Servicios />} />
      {/* <Route path="/sobre-nosotros" element={<SobreNosotros />} /> */} {/* Temporalmente oculto */}
      {/* <Route path="/nuestro-equipo" element={<NuestroEquipo />} /> */} {/* Temporalmente oculto */}
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cart" element={<Cart />} />
      {/* Ruta para configuración de administrador */}
      <Route path="/admin-setup" element={<AdminSetup />} />
      {/* Redirección al panel de administración de Laravel Filament */}
      <Route path="/admin" element={<AdminRedirect />} />
      {/* Rutas de admin - SOLO accesibles con login correcto */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/secure-dashboard"
        element={
          <ProtectedRoute>
            <SecureAdminDashboard />
          </ProtectedRoute>
        }
      />
      {/* Rutas bajo servicios */}
      <Route path="/servicios/testimonios" element={<Testimonios />} />
      <Route path="/servicios/faq" element={<FAQ />} />
      <Route path="/servicios/flota" element={<Flota />} />
      {/* Redirecciones de rutas antiguas */}
      <Route path="/faq" element={<Navigate to="/servicios/faq" replace />} />
      <Route path="/flota" element={<Navigate to="/servicios/flota" replace />} />
      {/* Redireccionamiento de la ruta de blog a experiencias */}
      <Route path="/blog" element={<Navigate to="/experiencias" replace />} />
      <Route path="/blog/*" element={<Navigate to="/experiencias" replace />} />
      {/* Rutas de perfil y dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/edit"
        element={
          <ProtectedRoute>
            <ProfileEditPage />
          </ProtectedRoute>
        }
      />
      <Route path="/perfil" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/bookings"
        element={
          <ProtectedRoute>
            <Bookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/blog"
        element={
          <ProtectedRoute>
            <AdminBlog />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/galeria"
        element={
          <ProtectedRoute>
            <AdminGaleria />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/configuracion"
        element={
          <ProtectedRoute>
            <AdminConfiguracion />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/quotes"
        element={
          <ProtectedRoute>
            <AdminQuotes />
          </ProtectedRoute>
        }
      />
      {/* Payment pages */}
      <Route path="/orders/:orderNumber/payment-success" element={<PaymentSuccess />} />
      <Route path="/orders/:orderNumber/payment-cancelled" element={<PaymentCanceled />} />
      {/* Guest order lookup */}
      <Route path="/order-lookup" element={<OrderLookup />} />
      {/* Páginas de políticas y legales */}
      <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
      <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
      <Route path="/politica-cookies" element={<PoliticaCookies />} />
      {/* Rutas de submenu para servicios con páginas específicas */}
      <Route path="/servicios/traslados" element={<TransladosPage />} />
      <Route path="/servicios/fotografias" element={<FotografiasPage />} />
      <Route path="/servicios/guias" element={<GuiasPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const AppLayout = () => {
  return (
    <TooltipProvider>
      <ScrollToTop />
      <HeaderV2 />
      <SwissProgressBar />
      <Toaster />
      <Sonner />
      <AppRoutes />
      <CookieConsent />
      <WhatsAppFloat />
    </TooltipProvider>
  );
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <AppLayout />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
