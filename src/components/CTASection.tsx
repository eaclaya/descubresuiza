
import { Button } from "@/components/ui/button";
import { Calendar, Shield, CreditCard, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;
  
  return (
    <section className="py-20 bg-red-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485056616827-f534fe246296?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-red-600/70 via-red-600/60 to-red-600/80"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-white text-red-600 text-sm font-semibold rounded-full mb-3 animate-pulse">
              ¡Plazas Limitadas!
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Experimenta Suiza como nunca antes
            </h2>
            <p className="text-lg md:text-xl text-gray-100 mb-8">
              No esperes más para descubrir la magia de los Alpes suizos. Nuestros tours incluyen guía en español, hospedaje en hoteles selectos y experiencias gastronómicas auténticas.
            </p>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8 mb-10 transform hover:scale-105 transition-transform duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start">
                <div className="bg-white p-2 rounded-full text-red-600 mr-4">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">Reserva sin riesgos</h4>
                  <p className="text-sm text-gray-200">Cancelación gratuita hasta 30 días antes y devolución flexible por COVID-19.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-white p-2 rounded-full text-red-600 mr-4">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">Fechas disponibles {currentYear}-{nextYear}</h4>
                  <p className="text-sm text-gray-200">Tours mensuales garantizados y salidas especiales en temporada alta.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-white p-2 rounded-full text-red-600 mr-4">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">Seguridad garantizada</h4>
                  <p className="text-sm text-gray-200">Protocolos sanitarios y seguro de viaje internacional incluido.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-white p-2 rounded-full text-red-600 mr-4">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">Pago flexible</h4>
                  <p className="text-sm text-gray-200">Reserva con solo 20% y paga el resto en cómodas mensualidades sin intereses.</p>
                </div>
              </div>
            </div>
            
            <div className="text-center text-white mb-6">
              <span className="inline-block bg-red-700 text-yellow-100 px-3 py-1 rounded-full text-sm font-medium mb-2">Oferta especial</span>
              <p className="text-lg">10% de descuento en reservas anticipadas para {nextYear}</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 text-lg font-medium transform hover:scale-105 transition-all duration-300 shadow-lg">
              <Link to="/tour/suiza-panoramica" className="w-full h-full flex items-center justify-center">
                Reservar ahora
              </Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-red-700 px-8 py-6 text-lg transform hover:scale-105 transition-all duration-300">
              <Link to="/tours" className="w-full h-full flex items-center justify-center">
                Ver itinerarios
              </Link>
            </Button>
          </div>
          
          <div className="mt-10 text-center">
            <p className="text-sm text-gray-300">¿Preguntas? Contáctanos en <a href="mailto:info@descubresuiza.com" className="underline hover:text-white">info@descubresuiza.com</a> o llama al <a href="tel:+41123456789" className="underline hover:text-white">+41 123 456 789</a></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
