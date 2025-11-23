
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

export default function PlaceholderPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const segments = location.pathname.split('/').filter(segment => segment);
  
  // Obtener el título de la página basado en la URL
  const getPageTitle = () => {
    if (segments.length < 2) return "Página en desarrollo";
    
    // Capitalizamos el segmento para usarlo como título
    const lastSegment = segments[segments.length - 1];
    return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1);
  };

  // Determinar a dónde redirigir basado en la estructura de la URL
  const getRedirectPath = () => {
    if (segments.length < 1) return "/";
    return `/${segments[0]}`;
  };

  const getRedirectText = () => {
    if (segments.length < 1) return "Inicio";
    
    const section = segments[0];
    switch (section) {
      case "experiencias":
        return "Todas las experiencias";
      case "tours":
        return "Todos los tours";
      case "servicios":
        return "Todos los servicios";
      default:
        return section.charAt(0).toUpperCase() + section.slice(1);
    }
  };

  // Obtener imagen de fondo según la categoría
  const getBackgroundImage = () => {
    if (segments.length < 1) return "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b78ed0b9-6570-4415-bd64-8395c90333b9.png";
    
    const section = segments[0];
    switch (section) {
      case "experiencias":
        return "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png";
      case "tours":
        return "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/580a6fda-cb7f-4aa5-91d2-9deb817528f0.png"; // Imagen panorámica de Zurich
      case "servicios":
        return "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/3a2a2b16-bd91-45ae-a330-6d25b4ccffb0.png";
      case "zurich": // Para la página específica del Tour de Zurich
        return "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/580a6fda-cb7f-4aa5-91d2-9deb817528f0.png"; // Imagen panorámica de Zurich
      default:
        return "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b78ed0b9-6570-4415-bd64-8395c90333b9.png";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{getPageTitle()} | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Próximamente disponible: nueva experiencia en Descubre Suiza." 
        />
      </Helmet>
      
      <div 
        className="h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${getBackgroundImage()})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        
        <motion.div 
          className="container mx-auto px-4 relative z-10 text-center text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-black/30 backdrop-blur-sm p-8 rounded-lg max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-white/10">
                <AlertCircle className="h-12 w-12 text-yellow-300" />
              </div>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              ¡Próximamente!
            </h1>
            
            <p className="text-xl md:text-2xl mb-4">
              <span className="font-bold">{getPageTitle()}</span>
            </p>
            
            <p className="text-lg text-white mb-8 max-w-2xl mx-auto">
              Estamos trabajando arduamente para crear esta nueva experiencia inolvidable en Suiza.
              ¡Vuelve pronto para descubrir todo lo que tenemos preparado para ti!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => navigate(getRedirectPath())}
              >
                Ver {getRedirectText()}
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/20"
                onClick={() => navigate("/")}
              >
                Volver al inicio
              </Button>
            </div>
            
            <p className="mt-8 text-sm text-white/60">
              ¿Tienes alguna pregunta sobre esta experiencia? <a href="/contacto" className="underline hover:text-white">Contáctanos</a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
