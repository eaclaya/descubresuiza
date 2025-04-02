
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/components/AuthContext";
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
import Header from "./components/Header";
import Footer from "./components/Footer";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Toaster />
          <Sonner />
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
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
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
