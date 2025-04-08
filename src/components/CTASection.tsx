
import { Button } from "@/components/ui/button";
import { Calendar, Shield, CreditCard, CheckCircle, Wand } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;
  
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-red-700 to-red-900 py-24" id="custom-tour">
      <div className="absolute inset-0 bg-[url('/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg')] bg-cover bg-center opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Explora lo Mejor de Suiza</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">¿Buscas una experiencia única en Suiza?</h2>
            <p className="text-xl mb-8 leading-relaxed">
              Diseñamos tours a medida que se adaptan perfectamente a tus intereses, tiempo y presupuesto. 
              Nuestros guías locales te llevarán a descubrir la verdadera esencia de Suiza.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start">
                <Calendar className="mr-4 text-red-300 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Fechas Flexibles</h3>
                  <p className="text-gray-100">Viaja cuando quieras, aún tenemos disponibilidad para {currentYear} y {nextYear}.</p>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="mr-4 text-red-300 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Garantía de Seguridad</h3>
                  <p className="text-gray-100">Cancelación gratuita hasta 14 días antes y asistencia 24/7.</p>
                </div>
              </div>
              <div className="flex items-start">
                <CreditCard className="mr-4 text-red-300 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Pago Flexible</h3>
                  <p className="text-gray-100">Reserva con solo el 20% y paga el resto 30 días antes del viaje.</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="mr-4 text-red-300 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Servicio Personalizado</h3>
                  <p className="text-gray-100">Atención individual para crear la experiencia perfecta para ti.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <Wand className="h-6 w-6 text-red-600" />
              <h3 className="text-2xl font-bold text-gray-900">Crea tu tour a medida</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Cuéntanos qué te gustaría ver y hacer en Suiza, y diseñaremos juntos el viaje perfecto.
              Nuestros expertos locales te asesorarán sin compromiso.
            </p>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start">
                <div className="bg-red-50 rounded-full p-1 mr-3 mt-1">
                  <CheckCircle className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-gray-700">Itinerario personalizado según tus intereses</p>
              </div>
              <div className="flex items-start">
                <div className="bg-red-50 rounded-full p-1 mr-3 mt-1">
                  <CheckCircle className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-gray-700">Guía privado en tu idioma durante todo el viaje</p>
              </div>
              <div className="flex items-start">
                <div className="bg-red-50 rounded-full p-1 mr-3 mt-1">
                  <CheckCircle className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-gray-700">Duración y fechas adaptadas a tu disponibilidad</p>
              </div>
              <div className="flex items-start">
                <div className="bg-red-50 rounded-full p-1 mr-3 mt-1">
                  <CheckCircle className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-gray-700">Propuestas de alojamiento según tu presupuesto</p>
              </div>
            </div>
            
            <Button 
              asChild
              className="w-full bg-red-600 hover:bg-red-700 text-lg py-6"
            >
              <Link to="/contacto">Solicitar propuesta sin compromiso</Link>
            </Button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              Respuesta en menos de 24 horas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
