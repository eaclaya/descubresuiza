
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ServicesCTA: React.FC = () => {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">¿Listo para vivir Suiza de una manera única?</h2>
      <p className="mb-8">
        Contacta con nosotros y empieza a planificar tu experiencia personalizada en Suiza. Nuestro equipo estará encantado de ayudarte a crear recuerdos inolvidables.
      </p>
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
        <Button className="bg-white text-red-600 hover:bg-gray-100">
          <Link to="/contacto" className="w-full">Contactar ahora</Link>
        </Button>
        <Button variant="outline" className="border-white text-white hover:bg-red-700">
          <Link to="/tours" className="w-full">Ver nuestros tours</Link>
        </Button>
      </div>
    </div>
  );
};

export default ServicesCTA;
