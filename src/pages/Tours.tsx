import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Calendar, Clock, MapPin, Users, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const Tours = () => {
  const tours = [
    {
      id: "zurich",
      name: "Tour de Zúrich",
      description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza.",
      price: {
        group: {
          original: 195.00,
          offer: 170.00
        },
        private: {
          original: 850.00,
          offer: 750.00
        },
        privateWithPhotoshoot: {
          original: 1200.00,
          offer: 1050.00
        }
      },
      currency: "CHF",
      duration: "1 día",
      destinations: ["Zúrich", "Cascadas del Rin", "Fábrica de Chocolate Lindt"],
      startDates: ["15 Ene", "12 Feb", "10 Mar", "5 Abr", "20 May"],
      features: [
        "Visita a las Cascadas del Rin",
        "Recorrido a pie por Zúrich",
        "Visita a la Fábrica de Chocolate Lindt",
        "Degustación de chocolate",
        "Guía en español e inglés",
        "Grupos reducidos (máx. 7 personas)"
      ],
      highlights: [
        {
          name: "Cascadas del Rin",
          description: "Admirar las cataratas más grandes de Europa",
          duration: "1 hora"
        },
        {
          name: "Recorrido por Zúrich",
          description: "Explorar calles históricas y monumentos emblemáticos",
          duration: "2 horas"
        },
        {
          name: "Almuerzo Local",
          description: "Pausa para disfrutar de la gastronomía suiza",
          duration: "1 hora"
        },
        {
          name: "Fábrica de Chocolate Lindt",
          description: "Conocer el proceso de fabricación y degustar chocolate",
          duration: "2 horas"
        }
      ],
      included: [
        "Wi-Fi a bordo",
        "Vehículo con aire acondicionado",
        "Guía conductor",
        "Recogida en hotel",
        "Entrada a la Fábrica de Chocolate Lindt"
      ],
      notIncluded: [
        "Almuerzo",
        "Propina"
      ],
      groupSize: "Max. 7 personas",
      isPopular: true,
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95"
    },
    {
      id: "suiza-esencial",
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
      id: "suiza-panoramica",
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
      id: "gran-tour-suizo",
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
    },
    {
      id: "aventura-alpina",
      name: "Aventura Alpina",
      price: "1,699",
      duration: "8 días",
      destinations: ["Interlaken", "Grindelwald", "Zermatt", "Saas-Fee"],
      startDates: ["20 Ene", "15 Feb", "12 Mar", "8 Abr", "3 May"],
      features: [
        "Excursiones de alta montaña",
        "Tirolinas y puentes colgantes",
        "Caminata sobre glaciares",
        "Guía especializado",
        "Alojamiento en refugios alpinos",
        "Pensión completa",
        "Equipamiento incluido",
        "Seguro de aventura"
      ],
      groupSize: "Max. 8 personas",
      isPopular: false,
      image: "https://images.unsplash.com/photo-1465919292275-c60ba49da6ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "invierno-magico",
      name: "Invierno Mágico",
      price: "2,199",
      duration: "9 días",
      destinations: ["Zermatt", "St. Moritz", "Davos", "Gstaad"],
      startDates: ["5 Dic", "15 Dic", "10 Ene", "5 Feb", "20 Feb"],
      features: [
        "Esquí en estaciones de élite",
        "Clases con instructores certificados",
        "Snowshoeing y trineos de perros",
        "Spas termales alpinos",
        "Alojamiento en chalets",
        "Media pensión con fondue",
        "Pases para remontes",
        "Traslados en primera clase"
      ],
      groupSize: "Max. 10 personas",
      isPopular: true,
      discount: "10% descuento",
      image: "https://images.unsplash.com/photo-1551867633-194f125bddfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "gastronomia-suiza",
      name: "Suiza Gastronómica",
      price: "2,099",
      duration: "7 días",
      destinations: ["Zúrich", "Berna", "Ginebra", "Lugano"],
      startDates: ["8 Mar", "5 Abr", "10 May", "7 Jun", "12 Jul"],
      features: [
        "Tour de chocolaterías",
        "Cursos de fabricación de quesos",
        "Degustación de vinos en Lavaux",
        "Cenas en restaurantes con estrellas Michelin",
        "Visitas a mercados locales",
        "Clases de cocina suiza",
        "Alojamiento boutique",
        "Pensión completa gourmet"
      ],
      groupSize: "Max. 12 personas",
      isPopular: false,
      image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-red-600 mb-4">Nuestros Tours por Suiza</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Descubre nuestras experiencias cuidadosamente diseñadas para explorar lo mejor de Suiza, desde sus impresionantes Alpes hasta sus ciudades históricas.
            </p>
          </div>
          
          <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
            <div className="flex gap-2 flex-wrap">
              <Button variant="outline" className="bg-white">
                <Filter className="mr-2 h-4 w-4" /> Filtrar
              </Button>
              <Button variant="outline" className="bg-white">
                Duración
              </Button>
              <Button variant="outline" className="bg-white">
                Precio
              </Button>
              <Button variant="outline" className="bg-white">
                Destinos
              </Button>
            </div>
            <div className="text-sm text-gray-500">
              Mostrando {tours.length} tours disponibles
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour) => (
              <div 
                key={tour.id} 
                className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all ${
                  tour.isPopular ? 'ring-2 ring-red-600 relative' : ''
                }`}
              >
                {tour.isPopular && (
                  <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-semibold px-3 py-1 z-10">
                    Más popular
                  </div>
                )}
                <div className="relative h-56">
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
                    {tour.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                    {tour.features.length > 3 && (
                      <li className="text-sm text-gray-500 pl-7">
                        +{tour.features.length - 3} características más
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
                    <Link to={`/tour/${tour.id}`} className="w-full">
                      Ver detalles
                    </Link>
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
                  <Link to="/contacto">Solicitar presupuesto</Link>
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
                  <div className="text-3xl font-bold mb-2">Desde 999���</div>
                  <p className="text-gray-300">Precios variables según duración e inclusiones</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Tours;
