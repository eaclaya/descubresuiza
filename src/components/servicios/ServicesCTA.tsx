
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, CreditCard, Users, Clock } from "lucide-react";

const ServicesCTA: React.FC = () => {
  return (
    <div className="text-center max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">¿Listo para vivir Suiza de una manera única?</h2>
      <p className="mb-6 text-lg">
        Contacta con nosotros y empieza a planificar tu experiencia personalizada en Suiza. Nuestro equipo de expertos locales estará encantado de ayudarte a crear recuerdos inolvidables.
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Calendar className="h-6 w-6" />
          </div>
          <h3 className="font-medium">Disponibilidad</h3>
          <p className="text-sm opacity-90">Tours todo el año</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="font-medium">Grupos reducidos</h3>
          <p className="text-sm opacity-90">Máximo 7 personas</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <Clock className="h-6 w-6" />
          </div>
          <h3 className="font-medium">Duración flexible</h3>
          <p className="text-sm opacity-90">De 4h a varios días</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white/20 rounded-full p-3 mb-3">
            <CreditCard className="h-6 w-6" />
          </div>
          <h3 className="font-medium">Pago seguro</h3>
          <p className="text-sm opacity-90">Sin cargos ocultos</p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
        <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
          <Link to="/contacto" className="w-full">Contactar ahora</Link>
        </Button>
        <Button variant="outline" className="border-white text-white hover:bg-red-700 text-lg py-6">
          <Link to="/tours" className="w-full">Ver todos los tours</Link>
        </Button>
      </div>
      
      <p className="mt-4 text-sm opacity-80">
        Todos nuestros tours incluyen impuestos y pueden personalizarse según tus preferencias
      </p>
    </div>
  );
};

export default ServicesCTA;
