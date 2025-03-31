
import { Button } from "@/components/ui/button";
import { Check, Calendar, Clock, MapPin, Users } from "lucide-react";

const PricingSection = () => {
  const tours = [
    {
      name: "Suiza Esencial",
      price: "1,299",
      duration: "7 días",
      destinations: ["Zúrich", "Lucerna", "Interlaken", "Berna"],
      startDates: ["15 Ene", "12 Feb", "10 Mar", "5 Abr", "20 May"],
      features: [
        "Visita a Zúrich y Lucerna",
        "Excursión a los Alpes",
        "Paseo en barco por el lago",
        "Guía en español",
        "Alojamiento 3 estrellas",
        "Desayunos incluidos",
        "Transporte en tren panorámico"
      ],
      groupSize: "Max. 16 personas",
      isPopular: false,
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Suiza Panorámica",
      price: "1,899",
      duration: "10 días",
      destinations: ["Zúrich", "Lucerna", "Interlaken", "Zermatt", "Montreux", "Ginebra"],
      startDates: ["5 Ene", "2 Feb", "1 Mar", "15 Abr", "10 May", "5 Jun"],
      features: [
        "Tren panorámico Glacier Express",
        "Visita a 6 ciudades principales",
        "Excursión al Matterhorn",
        "Guía en español",
        "Alojamiento 4 estrellas",
        "Desayunos y 3 cenas incluidos",
        "Transporte en tren y autobús privado",
        "Crucero por el Lago Lemán"
      ],
      groupSize: "Max. 12 personas",
      isPopular: true,
      discount: "15% descuento",
      image: "https://images.unsplash.com/photo-1637771241419-feaa0347d394?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Gran Tour Suizo",
      price: "2,499",
      duration: "14 días",
      destinations: ["Zúrich", "Basilea", "Berna", "Lucerna", "Interlaken", "Zermatt", "Lugano", "St. Moritz", "Davos", "Ginebra"],
      startDates: ["10 Ene", "7 Feb", "7 Mar", "4 Abr", "2 May", "6 Jun"],
      features: [
        "Recorrido completo del país",
        "Experiencia gastronómica",
        "Actividades de aventura",
        "Guía en español",
        "Alojamiento 4-5 estrellas",
        "Pensión completa",
        "Traslados en trenes panorámicos",
        "Teleféricos y atracciones incluidas",
        "Crucero privado en el lago de Lucerna"
      ],
      groupSize: "Max. 10 personas",
      isPopular: false,
      image: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            Tours Exclusivos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Nuestros Tours por Suiza
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ofrecemos diferentes opciones para que puedas descubrir Suiza a tu manera, con itinerarios cuidadosamente diseñados para aprovechar cada momento y adaptados a tus intereses y presupuesto.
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
                <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-semibold px-3 py-1 z-10">
                  Más popular
                </div>
              )}
              <div className="relative h-48">
                <img 
                  src={tour.image} 
                  alt={tour.name} 
                  className="w-full h-full object-cover"
                />
                {tour.discount && (
                  <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-800 text-xs font-bold px-2 py-1 rounded">
                    {tour.discount}
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{tour.name}</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {tour.destinations.slice(0, 3).map((destination, i) => (
                    <span key={i} className="inline-flex items-center bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                      <MapPin className="w-3 h-3 mr-1" />
                      {destination}
                    </span>
                  ))}
                  {tour.destinations.length > 3 && (
                    <span className="inline-flex items-center bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                      +{tour.destinations.length - 3}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{tour.groupSize}</span>
                  </div>
                </div>
                
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold">{tour.price}€</span>
                  <span className="text-gray-500">por persona</span>
                </div>
                
                <div className="mb-4">
                  <div className="text-sm font-medium mb-2">Próximas salidas:</div>
                  <div className="flex flex-wrap gap-1">
                    {tour.startDates.slice(0, 3).map((date, i) => (
                      <span key={i} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        {date}
                      </span>
                    ))}
                    {tour.startDates.length > 3 && (
                      <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                        +{tour.startDates.length - 3}
                      </span>
                    )}
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {tour.features.slice(0, 5).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                  {tour.features.length > 5 && (
                    <li className="text-sm text-gray-500 pl-7">
                      +{tour.features.length - 5} características más
                    </li>
                  )}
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

        <div className="mt-16 bg-white rounded-xl overflow-hidden shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <span className="inline-block px-3 py-1 bg-green-100 text-green-600 text-sm font-semibold rounded-full mb-3">
                ¡Novedad!
              </span>
              <h3 className="text-2xl font-bold mb-4">Tour Personalizado</h3>
              <p className="text-gray-600 mb-6">
                Diseña tu propio itinerario por Suiza con la ayuda de nuestros expertos locales. Crea una experiencia única adaptada completamente a tus intereses, tiempo y presupuesto.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5 mr-2" />
                  <span className="text-gray-600">Itinerario a medida</span>
                </div>
                <div className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5 mr-2" />
                  <span className="text-gray-600">Tú eliges las fechas</span>
                </div>
                <div className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5 mr-2" />
                  <span className="text-gray-600">Actividades personalizadas</span>
                </div>
                <div className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5 mr-2" />
                  <span className="text-gray-600">Guía privado opcional</span>
                </div>
              </div>
              
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Solicitar presupuesto
              </Button>
            </div>
            <div className="bg-gray-900 relative overflow-hidden h-64 lg:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1532054042869-c409cdfd5d3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Montañas suizas" 
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 lg:p-12 text-white max-w-md">
                <div className="text-3xl font-bold mb-2">Desde 999€</div>
                <p className="text-gray-300">Precios variables según duración e inclusiones</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
