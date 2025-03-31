
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const PricingSection = () => {
  const tours = [
    {
      name: "Suiza Esencial",
      price: "1,299",
      duration: "7 días",
      features: [
        "Visita a Zúrich y Lucerna",
        "Excursión a los Alpes",
        "Paseo en barco por el lago",
        "Guía en español",
        "Alojamiento 3 estrellas"
      ],
      isPopular: false
    },
    {
      name: "Suiza Panorámica",
      price: "1,899",
      duration: "10 días",
      features: [
        "Tren panorámico Glacier Express",
        "Visita a 4 ciudades principales",
        "Excursión al Matterhorn",
        "Guía en español",
        "Alojamiento 4 estrellas"
      ],
      isPopular: true
    },
    {
      name: "Gran Tour Suizo",
      price: "2,499",
      duration: "14 días",
      features: [
        "Recorrido completo del país",
        "Experiencia gastronómica",
        "Actividades de aventura",
        "Guía en español",
        "Alojamiento 4-5 estrellas"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Nuestros Tours
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ofrecemos diferentes opciones para que puedas descubrir Suiza a tu manera, con itinerarios cuidadosamente diseñados para aprovechar cada momento.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-xl overflow-hidden shadow-sm ${
                tour.isPopular ? 'ring-2 ring-red-600 relative' : ''
              }`}
            >
              {tour.isPopular && (
                <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-semibold px-3 py-1">
                  Más popular
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{tour.name}</h3>
                <div className="text-sm text-gray-500 mb-3">{tour.duration}</div>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold">{tour.price}€</span>
                  <span className="text-gray-500">por persona</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {tour.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${
                    tour.isPopular 
                      ? 'bg-red-600 text-white hover:bg-red-700' 
                      : 'bg-white text-red-600 border border-red-600 hover:bg-red-50'
                  }`}
                >
                  Reservar ahora
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
