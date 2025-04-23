import React from "react";
import { Calendar, ShieldCheck, CreditCard, Clock, Languages, Smile, CheckCircle, Car } from "lucide-react";
const SpecsSection = () => {
  return <section className="py-20 bg-red-600 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experimenta Suiza como nunca antes
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Nuestros tours están diseñados para ofrecerte la mejor experiencia con todas las garantías y facilidades
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Fechas disponibles */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/20 rounded-full p-4 mb-4">
              <Calendar className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Fechas disponibles</h3>
            <p className="opacity-90">
              Tours disponibles todos los días del año. Reserva con hasta 48h de anticipación.
            </p>
          </div>
          
          {/* Máxima seguridad */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/20 rounded-full p-4 mb-4">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Máxima seguridad</h3>
            <p className="opacity-90">
              Vehículos sanitizados regularmente y equipados con todas las medidas de seguridad requeridas.
            </p>
          </div>
          
          {/* Pago flexible */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/20 rounded-full p-4 mb-4">
              <CreditCard className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Pago flexible</h3>
            <p className="opacity-90">
              Paga en línea con tarjeta de crédito o PayPal. También aceptamos transferencias bancarias.
            </p>
          </div>
          
          {/* Duración adaptada */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/20 rounded-full p-4 mb-4">
              <Clock className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Duración adaptada</h3>
            <p className="opacity-90">
              Tours de diferentes duraciones adaptados a tus necesidades, desde 4 horas hasta varios días.
            </p>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto mt-16 pt-12 border-t border-white/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <div className="bg-white/20 rounded-full p-2 mr-4">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-lg">Guías expertos multilingües</h4>
                <p className="opacity-90 text-sm">Contamos con guías turísticos multilingües que hablan español, inglés, francés, italiano y árabe. Indica tu preferencia de idioma al reservar.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white/20 rounded-full p-2 mr-4">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-lg">Tours personalizados</h4>
                <p className="opacity-90 text-sm">Adaptamos nuestros recorridos a tus preferencias y necesidades específicas.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white/20 rounded-full p-2 mr-4">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-lg">Transporte premium</h4>
                <p className="opacity-90 text-sm">Vehículos Mercedes-Benz cómodos y espaciosos con WiFi y bebidas incluidas.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white/20 rounded-full p-2 mr-4">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-lg">Experiencias auténticas</h4>
                <p className="opacity-90 text-sm">Descubre la verdadera cultura suiza lejos de las rutas turísticas masificadas.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default SpecsSection;
