import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n/config";
import Index from "./pages/Index";
import Tours from "./pages/Tours";
import TourDetail from "./pages/TourDetail";
import Contacto from "./pages/Contacto";
import SobreNosotros from "./pages/SobreNosotros";
import Servicios from "./pages/Servicios";
import Flota from "./pages/Flota";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Carrito from "./pages/Carrito";
import MisReservas from "./pages/MisReservas";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCanceled from "./pages/PaymentCanceled";
import BusquedaPage from "./pages/busqueda";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Testimonios from "./pages/Testimonios";
import FAQ from "./pages/FAQ";
import NuestroEquipo from "./pages/NuestroEquipo";
import TourPersonalizado from "./pages/TourPersonalizado";
import PoliticaPrivacidad from "./pages/PoliticaPrivacidad";
import TerminosCondiciones from "./pages/TerminosCondiciones";
import PoliticaCookies from "./pages/PoliticaCookies";
import ProfileEditPage from "./pages/profile/edit";
import PlaceholderPage from "./pages/PlaceholderPage";
import AdminBlog from "./pages/admin/AdminBlog";
import AdminGaleria from "./pages/admin/AdminGaleria";
import AdminConfiguracion from "./pages/admin/AdminConfiguracion";
import AdminQuotes from "./pages/admin/AdminQuotes";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "./components/AuthContext";
import { Toaster } from "./components/ui/toaster";
import CookieConsent from "./components/CookieConsent";
import "./App.css";

// Nested route imports
import IndexUpdated from "./pages/home/Index";
import ContactoIndex from "./pages/contacto";
import ExperienciasIndex from "./pages/experiencias";
import SobreNosotrosIndex from "./pages/sobre-nosotros";
import ServiciosIndex from "./pages/servicios";
import FlotaIndex from "./pages/flota";
import ToursIndex from "./pages/tours";
import TransladosIndex from "./pages/traslados";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <I18nextProvider i18n={i18n}>
          <Router>
            <AuthProvider>
              <Routes>
                {/* Existing routes */}
                <Route path="/" element={<Index />} />
                <Route path="/tours" element={<Tours />} />
                <Route path="/tours/:tourId" element={<TourDetail />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/sobre-nosotros" element={<SobreNosotros />} />
                <Route path="/servicios" element={<Servicios />} />
                <Route path="/flota" element={<Flota />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/mis-reservas" element={<MisReservas />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/payment-canceled" element={<PaymentCanceled />} />
                <Route path="/busqueda" element={<BusquedaPage />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/testimonios" element={<Testimonios />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/nuestro-equipo" element={<NuestroEquipo />} />
                <Route path="/tour-personalizado" element={<TourPersonalizado />} />
                <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
                <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
                <Route path="/politica-cookies" element={<PoliticaCookies />} />
                <Route path="/profile/edit" element={<ProfileEditPage />} />
                
                {/* Admin routes */}
                <Route path="/admin" element={<PlaceholderPage />} />
                <Route path="/admin/blog" element={<AdminBlog />} />
                <Route path="/admin/galeria" element={<AdminGaleria />} />
                <Route path="/admin/configuracion" element={<AdminConfiguracion />} />
                <Route path="/admin/quotes" element={<AdminQuotes />} />
                
                {/* Nested routes */}
                <Route path="/home/*" element={<IndexUpdated />} />
                <Route path="/contacto/*" element={<ContactoIndex />} />
                <Route path="/experiencias/*" element={<ExperienciasIndex />} />
                <Route path="/sobre-nosotros/*" element={<SobreNosotrosIndex />} />
                <Route path="/servicios/*" element={<ServiciosIndex />} />
                <Route path="/flota/*" element={<FlotaIndex />} />
                <Route path="/tours/*" element={<ToursIndex />} />
                <Route path="/traslados/*" element={<TransladosIndex />} />
                
                {/* 404 */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              <Toaster />
              <CookieConsent />
            </AuthProvider>
          </Router>
        </I18nextProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
