
import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Página No Encontrada | Error 404 | Descubre Suiza</title>
        <meta 
          name="description" 
          content="La página que buscas no existe o ha sido movida." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow flex items-center justify-center bg-gray-50 py-20">
        <div className="container max-w-md text-center px-4">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center text-red-600">
              <AlertTriangle size={40} />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Error 404</h1>
          <h2 className="text-2xl font-medium text-gray-700 mb-6">Página no encontrada</h2>
          
          <p className="text-gray-600 mb-8">
            Lo sentimos, la página que buscas no existe o ha sido movida a otra ubicación.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link to="/">Volver al inicio</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/tours">Explorar tours</Link>
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
