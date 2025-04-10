
import { Button } from "@/components/ui/button";
import { Check, Calendar, Clock, MapPin, Users, Mail, Wand2 } from "lucide-react";
import { Link } from "react-router-dom";

const PricingSection = () => {
  const tours = [{
    name: "Tour de Zúrich",
    price: "699",
    duration: "1 día",
    destinations: ["Zúrich"],
    features: ["Tour por el casco histórico", "Paseo a orillas del río Limmat", "Visita a la catedral Grossmünster", "Paseo por distrito financiero", "Guía privado en español", "Transporte incluido"],
    groupSize: "Privado (1-6 personas)",
    isPopular: true,
    image: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
    link: "/tours/zurich"
  }, {
    name: "Tour de los Alpes Suizos",
    price: "899",
    duration: "1 día",
    destinations: ["Grindelwald", "Lauterbrunnen"],
    features: ["Visita al Valle de Lauterbrunnen", "Paseo por Grindelwald", "Vistas panorámicas de montañas", "Lago Lungern", "Cataratas Giessbach", "Guía privado en español", "Transporte incluido"],
    groupSize: "Privado (1-6 personas)",
    isPopular: false,
    image: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
    link: "/tours/alpes"
  }, {
    name: "Tour de Appenzell",
    price: "799",
    duration: "1 día",
    destinations: ["Appenzell", "Kronberg", "Mosterei"],
    features: ["Recorrido por el pueblo tradicional", "Visita a fábrica de cerveza", "Degustación de quesos locales", "Chocolarium", "Guía privado en español", "Transporte incluido"],
    groupSize: "Privado (1-6 personas)",
    isPopular: false,
    image: "/lovable-uploads/DSC01240.jpg",
    link: "/tours/appenzell"
  }, {
    name: "Pack Promocional 3 Tours",
    price: "1,799",
    duration: "3 días",
    destinations: ["Zúrich", "Alpes Suizos", "Appenzell"],
    features: ["3 tours completos", "Ahorro del 20% sobre precio individual", "Itinerarios flexibles", "Guía privado en español", "Transporte incluido", "Personalización disponible"],
    groupSize: "Privado (1-6 personas)",
    isPopular: true,
    discount: "20% descuento",
    image: "/lovable-uploads/Lauterbrunnen4.jpg",
    link: "/tours/pack"
  }];
  
  return (
    <section className="bg-white py-20" id="pricing">
      <div className="container px-4 mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nuestros Tours por Suiza</h2>
          <p className="text-lg text-gray-600">Descubre las maravillas de Suiza con nuestros tours cuidadosamente diseñados para ofrecerte una experiencia inolvidable.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tours.map((tour, index) => (
            <div 
              key={index}
              className={`rounded-xl overflow-hidden border border-gray-200 transition-all duration-300 hover:shadow-xl flex flex-col ${
                tour.isPopular ? 'relative border-red-600 shadow-lg transform hover:-translate-y-2' : ''
              }`}
            >
              {tour.isPopular && (
                <div className="absolute top-0 right-0 bg-red-600 text-white py-1 px-4 rounded-bl-lg font-medium z-10">
                  Más popular
                </div>
              )}
              {tour.discount && (
                <div className="absolute top-0 left-0 bg-red-600 text-white py-1 px-4 rounded-br-lg font-medium z-10">
                  {tour.discount}
                </div>
              )}
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={tour.image}
                  alt={`Tour ${tour.name}`}
                  className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center mb-2">
                  <Calendar className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-gray-700">{tour.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{tour.name}</h3>
                <div className="flex items-start mb-3">
                  <MapPin className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">
                    {tour.destinations.join(', ')}
                  </span>
                </div>
                <div className="flex items-center mb-4">
                  <Users className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-gray-600">{tour.groupSize}</span>
                </div>
                <ul className="mb-6 space-y-2">
                  {tour.features.slice(0, 4).map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Desde</p>
                    <div className="flex items-end gap-2 mb-6">
                      <span className="text-3xl font-bold text-gray-900">€{tour.price}</span>
                      <span className="text-gray-600 text-sm">por tour</span>
                    </div>
                    <Button 
                      className="w-full bg-red-600 hover:bg-red-700"
                      asChild
                    >
                      <Link to={tour.link}>Ver detalles</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button asChild className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2">
            <Link to="/tours/personalizado">
              <Wand2 className="h-4 w-4" />
              Crear tour personalizado
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
