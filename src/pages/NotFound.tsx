
import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { MapPin, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const NotFound: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState("");
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se podría implementar la búsqueda real
    console.log("Búsqueda:", searchQuery);
    // Redirect a resultados de búsqueda
  };
  
  // Enlaces populares para ayudar a los usuarios
  const popularLinks = [
    { title: "Tour por Zúrich", path: "/tours/zurich" },
    { title: "Alpes Suizos", path: "/tours/alpes-suizos" },
    { title: "Nuestros Servicios", path: "/servicios" },
    { title: "Contacto", path: "/contacto" },
  ];

  return (
    <>
      <Helmet>
        <title>Página no encontrada | Descubre Suiza</title>
        <meta name="description" content="Lo sentimos, la página que estás buscando no existe. Descubre nuestros tours por Suiza y experiencias únicas." />
      </Helmet>
      
      <Navbar />
      
      <main className="container mx-auto px-4 py-16 min-h-[70vh] flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl w-full text-center space-y-6"
        >
          <div className="relative h-32 w-32 mx-auto">
            <div className="absolute inset-0 bg-red-100 rounded-full flex items-center justify-center">
              <MapPin className="h-16 w-16 text-red-500" />
            </div>
            <div className="absolute top-0 right-0">
              <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center shadow-md">
                <span className="text-xl font-bold text-red-600">?</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900">¡Vaya! Parece que te has perdido</h1>
          
          <p className="text-gray-600 text-lg">
            No hemos podido encontrar la página que estás buscando. Quizás ha sido movida, eliminada o nunca existió.
          </p>
          
          <div className="py-4">
            <form onSubmit={handleSearch} className="flex w-full max-w-lg mx-auto">
              <Input
                type="text"
                placeholder="Buscar en Descubre Suiza..."
                className="rounded-r-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button 
                type="submit" 
                className="rounded-l-none bg-red-600 hover:bg-red-700"
              >
                <Search className="h-4 w-4" />
              </Button>
            </form>
          </div>
          
          <div className="space-y-3">
            <p className="text-gray-700 font-medium">Enlaces populares:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {popularLinks.map((link, index) => (
                <Button 
                  key={index}
                  variant="outline"
                  asChild
                >
                  <Link to={link.path}>{link.title}</Link>
                </Button>
              ))}
            </div>
          </div>
          
          <div className="pt-4">
            <Button asChild variant="ghost">
              <Link to="/" className="flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la página de inicio
              </Link>
            </Button>
          </div>
        </motion.div>
      </main>
      
      <Footer />
    </>
  );
};

export default NotFound;
