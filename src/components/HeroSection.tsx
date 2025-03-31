
import { Button } from "@/components/ui/button";
import { MapPin, Mountain, Calendar, CloudSun } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="pt-20 md:pt-24 lg:pt-32 pb-16 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight gradient-text mb-6">
              Descubre Suiza: Paisajes que inspiran
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Sumérgete en la belleza incomparable de los Alpes suizos, lagos cristalinos y ciudades históricas. Experimenta la magia de Suiza con nuestros tours personalizados y guías expertos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-red-600 text-white hover:bg-red-700 px-8 py-6 text-lg">
                Reservar ahora
              </Button>
              <Button variant="outline" className="border-gray-300 hover:bg-gray-50 px-8 py-6 text-lg">
                Ver tours
              </Button>
            </div>
            <div className="mt-10">
              <p className="text-sm text-gray-500 mb-3">Experiencias destacadas:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3">
                  <div className="font-bold text-lg">Alpes</div>
                  <div className="text-xs text-gray-500">Senderismo</div>
                </div>
                <div className="text-center p-3">
                  <div className="font-bold text-lg">Lagos</div>
                  <div className="text-xs text-gray-500">Navegación</div>
                </div>
                <div className="text-center p-3">
                  <div className="font-bold text-lg">Trenes</div>
                  <div className="text-xs text-gray-500">Panorámicos</div>
                </div>
                <div className="text-center p-3">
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
                  className="max-w-full h-auto rounded-lg"
                />
              </div>
              <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-white/80 backdrop-blur-sm rounded-xl px-6 py-3 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="text-sm font-medium">Desde</div>
                  <div className="text-2xl font-bold">999€</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
