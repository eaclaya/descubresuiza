
import { Button } from "@/components/ui/button";
import { Check, Calendar, Clock, MapPin, Users, Mail, Wand } from "lucide-react";
import { Link } from "react-router-dom";

const PricingSection = () => {
  const tours = [{
    name: "Suiza Esencial",
    price: "1,299",
    duration: "7 días",
    destinations: ["Zúrich", "Lucerna", "Interlaken", "Berna"],
    startDates: ["15 Ene", "12 Feb", "10 Mar", "5 Abr", "20 May"],
    features: ["Visita a Zúrich y Lucerna", "Excursión a los Alpes", "Paseo en barco por el lago", "Guía en español", "Alojamiento 3 estrellas", "Desayunos incluidos", "Transporte en tren panorámico"],
    groupSize: "Max. 16 personas",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    name: "Suiza Panorámica",
    price: "1,899",
    duration: "10 días",
    destinations: ["Zúrich", "Lucerna", "Interlaken", "Zermatt", "Montreux", "Ginebra"],
    startDates: ["5 Ene", "2 Feb", "1 Mar", "15 Abr", "10 May", "5 Jun"],
    features: ["Tren panorámico Glacier Express", "Visita a 6 ciudades principales", "Excursión al Matterhorn", "Guía en español", "Alojamiento 4 estrellas", "Desayunos y 3 cenas incluidos", "Transporte en tren y autobús privado", "Crucero por el Lago Lemán"],
    groupSize: "Max. 12 personas",
    isPopular: true,
    discount: "15% descuento",
    image: "https://images.unsplash.com/photo-1637771241419-feaa0347d394?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    name: "Gran Tour Suizo",
    price: "2,499",
    duration: "14 días",
    destinations: ["Zúrich", "Basilea", "Berna", "Lucerna", "Interlaken", "Zermatt", "Lugano", "St. Moritz", "Davos", "Ginebra"],
    startDates: ["10 Ene", "7 Feb", "7 Mar", "4 Abr", "2 May", "6 Jun"],
    features: ["Recorrido completo del país", "Experiencia gastronómica", "Actividades de aventura", "Guía en español", "Alojamiento 4-5 estrellas", "Pensión completa", "Traslados en trenes panorámicos", "Teleféricos y atracciones incluidas", "Crucero privado en el lago de Lucerna"],
    groupSize: "Max. 10 personas",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    name: "Tour a Medida",
    customTour: true,
    duration: "Personalizable",
    destinations: ["A tu elección"],
    features: ["Itinerario 100% personalizado", "Destinos a tu elección", "Duración flexible", "Actividades según tus intereses", "Guía privado en tu idioma", "Transporte exclusivo", "Experiencias únicas", "Asistencia 24/7"],
    groupSize: "A tu elección",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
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
                  {!tour.customTour ? (
                    <div>
                      <p className="text-gray-500 text-sm mb-1">Desde</p>
                      <div className="flex items-end gap-2 mb-6">
                        <span className="text-3xl font-bold text-gray-900">€{tour.price}</span>
                        <span className="text-gray-600 text-sm">por persona</span>
                      </div>
                      <Button 
                        className="w-full bg-red-600 hover:bg-red-700"
                        asChild
                      >
                        <Link to="/tours">Ver detalles</Link>
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 mt-4 mb-3">
                        <Wand className="h-5 w-5 text-red-600" />
                        <span className="text-lg font-medium text-gray-900">Personaliza tu experiencia</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-6">
                        Diseñamos experiencias únicas adaptadas a tus preferencias, tiempo disponible e intereses específicos. Nuestros expertos locales crearán un itinerario exclusivo para ti.
                      </p>
                      <Button 
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-md py-6 text-base"
                        asChild
                      >
                        <Link to="/contacto" className="flex items-center justify-center gap-2">
                          <Mail className="h-5 w-5" />
                          Solicitar tour personalizado
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
