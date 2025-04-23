
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: Usuario intentó acceder a una ruta inexistente:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Página no encontrada | Error 404 | Descubre Suiza</title>
        <meta name="description" content="Lo sentimos, la página que buscas no existe o ha sido movida. Explora nuestros tours privados en Suiza con guías locales expertos." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://descubresuiza.com" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <img 
              src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
              alt="Logo Descubre Suiza" 
              title="Descubre Suiza - Tours privados en Suiza"
              className="w-32 h-auto mx-auto mb-8" 
            />
            
            <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">404</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
              Página no encontrada
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              Lo sentimos, la página que estás buscando no existe o ha sido movida.
              <br />
              Por favor, utiliza uno de los enlaces a continuación para continuar navegando.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => window.history.back()} 
                variant="outline" 
                className="flex items-center gap-2"
                title="Volver a la página anterior"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Volver atrás
              </Button>
              
              <Link to="/" title="Ir a la página de inicio">
                <Button className="bg-red-600 hover:bg-red-700 flex items-center gap-2">
                  <Home className="h-4 w-4" aria-hidden="true" />
                  Ir a inicio
                </Button>
              </Link>
            </div>
            
            <div className="mt-12">
              <h3 className="text-xl font-medium text-gray-700 mb-4">¿Buscabas alguno de nuestros tours?</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/tours/zurich" title="Tour de Zúrich">
                  <Button variant="outline" size="sm">Tour de Zúrich</Button>
                </Link>
                <Link to="/tours/alpes" title="Tour de los Alpes Suizos">
                  <Button variant="outline" size="sm">Tour Alpes Suizos</Button>
                </Link>
                <Link to="/tours/appenzell" title="Tour de Appenzell">
                  <Button variant="outline" size="sm">Tour de Appenzell</Button>
                </Link>
                <Link to="/tours" title="Ver todos los tours">
                  <Button variant="outline" size="sm">Ver todos los tours</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
