
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="pt-20 md:pt-24 lg:pt-32 pb-16 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight gradient-text mb-6">
              AirFlex Pro: Experiencia auditiva inmersiva
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Sumérgete en un sonido de alta fidelidad con cancelación de ruido activa y hasta 30 horas de duración de batería. Disfruta de la comodidad perfecta con los nuevos AirFlex Pro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-black text-white hover:bg-gray-800 px-8 py-6 text-lg">
                Comprar ahora
              </Button>
              <Button variant="outline" className="border-gray-300 hover:bg-gray-50 px-8 py-6 text-lg">
                Más información
              </Button>
            </div>
            <div className="mt-10">
              <p className="text-sm text-gray-500 mb-3">Características destacadas:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3">
                  <div className="font-bold text-lg">30h</div>
                  <div className="text-xs text-gray-500">Duración batería</div>
                </div>
                <div className="text-center p-3">
                  <div className="font-bold text-lg">ANC</div>
                  <div className="text-xs text-gray-500">Cancelación ruido</div>
                </div>
                <div className="text-center p-3">
                  <div className="font-bold text-lg">Hi-Res</div>
                  <div className="text-xs text-gray-500">Audio certificado</div>
                </div>
                <div className="text-center p-3">
                  <div className="font-bold text-lg">IP55</div>
                  <div className="text-xs text-gray-500">Resistente agua</div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="hero-animation">
                <img
                  src="https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"
                  alt="AirFlex Pro"
                  className="max-w-full h-auto rounded-lg"
                />
              </div>
              <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-white/80 backdrop-blur-sm rounded-xl px-6 py-3 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="text-sm font-medium">Desde</div>
                  <div className="text-2xl font-bold">299€</div>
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
