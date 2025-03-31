
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20 bg-red-600 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experimenta Suiza como nunca antes
          </h2>
          <p className="text-lg md:text-xl text-gray-100 mb-8">
            No esperes más para descubrir la magia de los Alpes suizos. Nuestros tours incluyen guía en español, hospedaje en hoteles selectos y experiencias gastronómicas auténticas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 text-lg">
              Reservar ahora
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-red-700 px-8 py-6 text-lg">
              Ver itinerarios
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
