
import { Button } from "@/components/ui/button";
import { MapPin, Mountain, Calendar, CloudSun, Globe, Shield, CreditCard, Clock } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="pt-20 md:pt-24 lg:pt-32 pb-16 overflow-hidden bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-red-100 text-red-600 text-xs font-medium px-2.5 py-0.5 rounded-full">Destino Premiado 2024</div>
              <div className="h-1 w-1 rounded-full bg-gray-300"></div>
              <div className="text-gray-500 text-sm">Tours en Español</div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Descubre Suiza: Paisajes que inspiran
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Sumérgete en la belleza incomparable de los Alpes suizos, lagos cristalinos y ciudades históricas. Experimenta la magia de Suiza con nuestros tours personalizados y guías expertos en español.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button className="bg-red-600 text-white hover:bg-red-700 px-8 py-6 text-lg">
                Reservar ahora
              </Button>
              <Button variant="outline" className="border-gray-300 hover:bg-gray-50 px-8 py-6 text-lg">
                Ver tours
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-600" />
                <span className="text-sm text-gray-600">Garantía de precio mínimo</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-red-600" />
                <span className="text-sm text-gray-600">Pago seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-red-600" />
                <span className="text-sm text-gray-600">Cambios flexibles</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-red-600" />
                <span className="text-sm text-gray-600">Guías locales</span>
              </div>
            </div>
            
            <div className="mt-10">
              <p className="text-sm text-gray-500 mb-3">Experiencias destacadas:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <Mountain className="w-6 h-6 text-red-600 mb-2" />
                  <div className="font-bold text-lg">Alpes</div>
                  <div className="text-xs text-gray-500">Senderismo</div>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <CloudSun className="w-6 h-6 text-red-600 mb-2" />
                  <div className="font-bold text-lg">Lagos</div>
                  <div className="text-xs text-gray-500">Navegación</div>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <Calendar className="w-6 h-6 text-red-600 mb-2" />
                  <div className="font-bold text-lg">Trenes</div>
                  <div className="text-xs text-gray-500">Panorámicos</div>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <MapPin className="w-6 h-6 text-red-600 mb-2" />
                  <div className="font-bold text-lg">Pueblos</div>
                  <div className="text-xs text-gray-500">Históricos</div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="hero-animation">
                <img
                  src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"
                  alt="Alpes Suizos"
                  className="max-w-full h-auto rounded-xl shadow-lg"
                />
              </div>
              <div className="absolute -bottom-10 -right-5 bg-white rounded-xl px-6 py-3 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="text-sm font-medium text-gray-500">Desde</div>
                  <div className="text-2xl font-bold text-red-600">999€</div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-yellow-400 text-yellow-800 text-xs font-semibold px-2.5 py-1.5 rounded">
                ¡Oferta Especial!
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
