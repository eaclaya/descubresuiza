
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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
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
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
