
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experimenta el sonido como nunca antes
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            No esperes más para disfrutar de la calidad de sonido y el confort que mereces. Los AirFlex Pro están disponibles con envío gratuito y 30 días de prueba sin compromiso.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-lg">
              Comprar ahora
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg">
              Ver especificaciones
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
