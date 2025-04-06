
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import ClimateVisualizer from "@/components/ClimateVisualizer";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  DollarSign, 
  Wifi, 
  Utensils, 
  Coffee, 
  Mountain, 
  Compass, 
  Camera, 
  Shield,
  Check 
} from "lucide-react";

interface TourItineraryItem {
  day: string;
  title: string;
  description: string;
}

interface TourData {
  name: string;
  price: string;
  duration: string;
  destinations: string[];
  startDates: string[];
  features: string[];
  groupSize: string;
  isPopular: boolean;
  discount?: string;
  images: string[];
  description: string;
  itinerary: TourItineraryItem[];
  included: string[];
  notIncluded: string[];
}

interface ToursDataType {
  [key: string]: TourData;
}

const TourDetail = () => {
  const { tourId } = useParams<{ tourId: string }>();
  
  const toursData: ToursDataType = {
    "zurich": {
      name: "Tour de Zúrich",
      price: "170",
      duration: "1 día",
      destinations: ["Zúrich", "Cascadas del Rin", "Fábrica de Chocolate Lindt"],
      startDates: ["15 Ene 2025", "12 Feb 2025", "10 Mar 2025", "5 Abr 2025", "20 May 2025"],
      features: [
        "Visita a las Cascadas del Rin",
        "Recorrido por el casco antiguo de Zúrich",
        "Visita a la fábrica de chocolate Lindt",
        "Degustación de chocolate",
        "Guía en español e inglés",
        "Grupos reducidos (máx. 7 personas)"
      ],
      groupSize: "Max. 7 personas",
      isPopular: true,
      discount: "13% descuento",
      images: [
        "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      description: "Descubre la belleza y el encanto de Zúrich con nuestro exclusivo tour. Iniciaremos el día visitando las impresionantes Cascadas del Rin, las cataratas más grandes de Europa, donde podrás admirar su majestuosidad y poder. A continuación, recorreremos a pie la vibrante ciudad de Zúrich, explorando sus calles adoquinadas y monumentos históricos, desde la Bahnhofstrasse hasta el casco antiguo, para que te sumerjas en su rica historia y ambiente único. Después de una pausa para almorzar en un acogedor restaurante local, nos dirigiremos a la famosa fábrica de chocolate Lindt, donde aprenderás sobre el proceso de elaboración del chocolate y disfrutarás de una degustación exclusiva.",
      itinerary: [
        {
          day: "9:00",
          title: "Cascadas del Rin",
          description: "Comenzamos el día con una visita a las impresionantes Cascadas del Rin, donde podrás admirar la fuerza y la belleza de estas majestuosas cataratas."
        },
        {
          day: "11:00",
          title: "Recorrido por Zúrich",
          description: "Continuamos con una visita a pie por la ciudad, recorriendo calles históricas y monumentos emblemáticos como la Bahnhofstrasse y el casco antiguo."
        },
        {
          day: "13:00",
          title: "Parada para Comer",
          description: "Hacemos una pausa en un restaurante local para que disfrutes de la auténtica gastronomía suiza."
        },
        {
          day: "14:00",
          title: "Fábrica de Chocolate Lindt",
          description: "Visitamos la famosa fábrica, donde conocerás el proceso de fabricación del chocolate y disfrutarás de degustaciones."
        },
        {
          day: "16:00",
          title: "Regreso al Hotel",
          description: "Finalizamos el día llevando de regreso a los clientes a su hotel en Zúrich, asegurándonos de que hayan disfrutado de cada momento."
        }
      ],
      included: [
        "Conexión Wi-Fi a bordo",
        "Vehículo con aire acondicionado",
        "Guía conductor y atención personalizada",
        "Recogida en el hotel",
        "Entrada a la Fábrica de Chocolate Lindt"
      ],
      notIncluded: [
        "Almuerzo",
        "Propina"
      ]
    },
    "suiza-esencial": {
      name: "Suiza Esencial",
      price: "1,299",
      duration: "7 días",
      destinations: ["Zúrich", "Lucerna", "Interlaken", "Berna"],
      startDates: ["15 Ene 2025", "12 Feb 2025", "10 Mar 2025", "5 Abr 2025", "20 May 2025"],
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
      images: [
        "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      description: "Descubre lo mejor de Suiza en una semana completa. Este tour te llevará por las ciudades más emblemáticas y paisajes impresionantes, comenzando en Zúrich, la capital financiera, para luego explorar la encantadora Lucerna con su famoso puente de la Capilla. Continuaremos hacia Interlaken, ubicada entre dos lagos y puerta de entrada a los majestuosos Alpes, para finalizar en Berna, la capital con su precioso casco histórico medieval.",
      itinerary: [
        {
          day: "Día 1",
          title: "Llegada a Zúrich",
          description: "Recepción en el aeropuerto y traslado al hotel. Tour de orientación por el centro histórico."
        },
        {
          day: "Día 2",
          title: "Zúrich",
          description: "Visita guiada por la ciudad, incluyendo Bahnhofstrasse, el casco antiguo y crucero por el lago."
        },
        {
          day: "Día 3",
          title: "Zúrich - Lucerna",
          description: "Traslado a Lucerna. Visita del Puente de la Capilla, el León de Lucerna y tiempo libre."
        },
        {
          day: "Día 4",
          title: "Lucerna - Monte Pilatus",
          description: "Excursión al Monte Pilatus en el teleférico panorámico. Vistas espectaculares de los Alpes."
        },
        {
          day: "Día 5",
          title: "Lucerna - Interlaken",
          description: "Viaje en tren panorámico a Interlaken. Paseo por la ciudad entre los lagos Thun y Brienz."
        },
        {
          day: "Día 6",
          title: "Interlaken - Berna",
          description: "Viaje a Berna. Visita guiada por el casco histórico, Patrimonio de la UNESCO."
        },
        {
          day: "Día 7",
          title: "Berna - Salida",
          description: "Tiempo libre en Berna y traslado al aeropuerto para el vuelo de regreso."
        }
      ],
      included: [
        "6 noches de alojamiento en hoteles de 3 estrellas",
        "Desayunos diarios tipo buffet",
        "Transporte en tren panorámico y autobús",
        "Guía en español durante todo el recorrido",
        "Entradas a las atracciones mencionadas",
        "Paseo en barco por el lago de Zúrich",
        "Excursión al Monte Pilatus",
        "Seguro de viaje básico"
      ],
      notIncluded: [
        "Vuelos internacionales",
        "Comidas y cenas no mencionadas",
        "Gastos personales",
        "Propinas para guías y conductores",
        "Seguro de cancelación (opcional)"
      ]
    },
    "suiza-panoramica": {
      name: "Suiza Panorámica",
      price: "1,899",
      duration: "10 días",
      destinations: ["Zúrich", "Lucerna", "Interlaken", "Zermatt", "Montreux", "Ginebra"],
      startDates: ["5 Ene 2025", "2 Feb 2025", "1 Mar 2025", "15 Abr 2025", "10 May 2025", "5 Jun 2025"],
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
      images: [
        "https://images.unsplash.com/photo-1637771241419-feaa0347d394?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1565108145644-7c5a75b4de16?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      description: "Un viaje completo que te permite experimentar la diversidad de Suiza en 10 días inolvidables. Desde las modernas ciudades cosmopolitas hasta pueblos alpinos tradicionales, pasando por impresionantes paisajes montañosos y lagos cristalinos. Viajarás en el legendario tren Glacier Express, contemplarás el majestuoso Matterhorn y disfrutarás de la elegante Riviera Suiza en el Lago Lemán.",
      itinerary: [
        {
          day: "Día 1",
          title: "Llegada a Zúrich",
          description: "Recepción en el aeropuerto y traslado al hotel. Cena de bienvenida."
        },
        {
          day: "Día 2",
          title: "Zúrich - Lucerna",
          description: "Visita panorámica de Zúrich y traslado a Lucerna. Recorrido por el casco histórico."
        },
        {
          day: "Día 3",
          title: "Lucerna - Monte Titlis",
          description: "Excursión al Monte Titlis en teleférico giratorio. Tarde libre en Lucerna."
        },
        {
          day: "Día 4",
          title: "Lucerna - Interlaken",
          description: "Viaje en el tren Golden Pass a Interlaken. Tiempo libre para explorar."
        },
        {
          day: "Día 5",
          title: "Interlaken - Jungfraujoch",
          description: "Excursión al Jungfraujoch, 'Top of Europe', la estación ferroviaria más alta de Europa."
        },
        {
          day: "Día 6",
          title: "Interlaken - Zermatt",
          description: "Viaje a Zermatt, pueblo libre de coches al pie del Matterhorn."
        },
        {
          day: "Día 7",
          title: "Zermatt - Gornergrat",
          description: "Subida al mirador de Gornergrat para contemplar el Matterhorn. Tarde libre."
        },
        {
          day: "Día 8",
          title: "Zermatt - Montreux",
          description: "Viaje en el famoso Glacier Express. Llegada a Montreux en la Riviera Suiza."
        },
        {
          day: "Día 9",
          title: "Montreux - Ginebra",
          description: "Visita al Castillo de Chillon y crucero por el Lago Lemán hasta Ginebra."
        },
        {
          day: "Día 10",
          title: "Ginebra - Salida",
          description: "Visita panorámica de Ginebra y traslado al aeropuerto."
        }
      ],
      included: [
        "9 noches de alojamiento en hoteles de 4 estrellas",
        "Desayunos diarios tipo buffet",
        "3 cenas especiales incluyendo fondue tradicional",
        "Billetes de tren panorámico Glacier Express y Golden Pass",
        "Guía en español durante todo el recorrido",
        "Todas las excursiones mencionadas",
        "Entradas a las atracciones",
        "Crucero por el Lago Lemán",
        "Seguro de viaje premium"
      ],
      notIncluded: [
        "Vuelos internacionales",
        "Comidas no mencionadas",
        "Bebidas",
        "Gastos personales",
        "Propinas"
      ]
    },
    "gran-tour-suizo": {
      name: "Gran Tour Suizo",
      price: "2,499",
      duration: "14 días",
      destinations: ["Zúrich", "Basilea", "Berna", "Lucerna", "Interlaken", "Zermatt", "Lugano", "St. Moritz", "Davos", "Ginebra"],
      startDates: ["10 Ene 2025", "7 Feb 2025", "7 Mar 2025", "4 Abr 2025", "2 May 2025", "6 Jun 2025"],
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
      images: [
        "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      description: "La experiencia definitiva en Suiza, un viaje de 14 días que abarca todas las regiones del país, desde los Alpes hasta los lagos, pasando por ciudades históricas y modernos centros urbanos. Disfrutarás de la mejor gastronomía, hospedaje de primer nivel y actividades exclusivas que te permitirán conocer a fondo la cultura, tradiciones y paisajes suizos.",
      itinerary: [
        {
          day: "Día 1-2",
          title: "Zúrich",
          description: "Llegada, visita detallada de la ciudad y excursión a las cataratas del Rin."
        },
        {
          day: "Día 3-4",
          title: "Basilea y Berna",
          description: "Exploración de Basilea, ciudad fronteriza con Francia y Alemania, y visita a la capital, Berna."
        },
        {
          day: "Día 5-6",
          title: "Lucerna e Interlaken",
          description: "Recorrido por Lucerna y crucero privado. Traslado a Interlaken y excursión al Jungfraujoch."
        },
        {
          day: "Día 7-8",
          title: "Zermatt",
          description: "Viaje a Zermatt, excursión al Gornergrat y día libre para actividades opcionales."
        },
        {
          day: "Día 9-10",
          title: "Lugano",
          description: "Traslado a la región italiana de Suiza. Excursiones por el lago y montañas circundantes."
        },
        {
          day: "Día 11-12",
          title: "St. Moritz y Davos",
          description: "Viaje en el Bernina Express hasta St. Moritz y visita a la exclusiva Davos."
        },
        {
          day: "Día 13-14",
          title: "Ginebra y salida",
          description: "Traslado a Ginebra, visita de la ciudad internacional y tiempo libre antes del vuelo de regreso."
        }
      ],
      included: [
        "13 noches en hoteles de 4-5 estrellas seleccionados",
        "Pensión completa con experiencias gastronómicas exclusivas",
        "Todos los traslados en trenes panorámicos y vehículos privados",
        "Guía experto en español dedicado",
        "Todas las excursiones y entradas",
        "Degustaciones de vino y chocolate",
        "Crucero privado en el lago de Lucerna",
        "Teleféricos y atracciones",
        "Seguro de viaje premium con cobertura completa"
      ],
      notIncluded: [
        "Vuelos internacionales",
        "Gastos personales",
        "Actividades opcionales no mencionadas",
        "Propinas (aunque son recomendadas)"
      ]
    }
  };
  
  const tour = tourId ? toursData[tourId as keyof typeof toursData] : null;
  
  if (!tour) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Tour no encontrado</h1>
          <p className="mb-6">Lo sentimos, el tour que buscas no existe o ha sido eliminado.</p>
          <Button>
            <Link to="/tours">Ver todos los tours</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24">
        <div className="relative h-96 md:h-[500px] overflow-hidden">
          <img 
            src={tour.images[0]} 
            alt={tour.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
          <div className="absolute bottom-0 left-0 w-full p-8">
            <div className="container mx-auto">
              <div className="max-w-4xl">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{tour.name}</h1>
                <div className="flex flex-wrap gap-4 text-white mb-4">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    {tour.destinations.slice(0, 3).join(", ")}
                    {tour.destinations.length > 3 && ` y ${tour.destinations.length - 3} más`}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    {tour.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    {tour.groupSize}
                  </div>
                </div>
                
                {tour.discount && (
                  <div className="inline-block bg-yellow-400 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold mb-4">
                    {tour.discount}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6">Descripción del Tour</h2>
                <p className="text-gray-700 mb-8">{tour.description}</p>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <Calendar className="w-6 h-6 mx-auto text-red-600 mb-2" />
                    <div className="text-sm font-medium">{tour.duration}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <MapPin className="w-6 h-6 mx-auto text-red-600 mb-2" />
                    <div className="text-sm font-medium">{tour.destinations.length} Destinos</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <Users className="w-6 h-6 mx-auto text-red-600 mb-2" />
                    <div className="text-sm font-medium">{tour.groupSize}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <DollarSign className="w-6 h-6 mx-auto text-red-600 mb-2" />
                    <div className="text-sm font-medium">Desde {tour.price}€</div>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold mb-4">Destacados del viaje</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {tour.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5 mr-3" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2 mb-8">
                  <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm">
                    <Wifi className="w-4 h-4 mr-1 text-gray-600" />
                    <span>WiFi en hoteles</span>
                  </div>
                  <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm">
                    <Utensils className="w-4 h-4 mr-1 text-gray-600" />
                    <span>Desayunos</span>
                  </div>
                  <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm">
                    <Coffee className="w-4 h-4 mr-1 text-gray-600" />
                    <span>Café/té</span>
                  </div>
                </div>
                
                <ClimateVisualizer 
                  imageUrl={tour.images[0]} 
                  location={tour.destinations[0]} 
                />
                
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {tour.images.map((image, index) => (
                    <div key={index} className="rounded-lg overflow-hidden aspect-video">
                      <img src={image} alt={`${tour.name} ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                <h2 className="text-2xl font-bold mb-6">Itinerario del viaje</h2>
                <div className="space-y-8">
                  {tour.itinerary.map((day, index) => (
                    <div key={index} className="relative pl-8 border-l-2 border-red-200">
                      <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">
                        {index + 1}
                      </div>
                      <h3 className="text-lg font-semibold text-red-600">{day.day}: {day.title}</h3>
                      <p className="text-gray-600 mt-1">{day.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center text-green-600">
                      <Check className="w-5 h-5 mr-2" />
                      Incluido
                    </h3>
                    <ul className="space-y-2">
                      {tour.included.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mt-1 mr-2" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-4 text-red-600">No incluido</h3>
                    <ul className="space-y-2">
                      {tour.notIncluded.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-red-500 font-bold text-sm mt-1 mr-2">×</span>
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6 sticky top-24">
                <div className="text-center mb-4">
                  <span className="text-4xl font-bold">{tour.price}€</span>
                  <span className="text-gray-500 ml-1">por persona</span>
                </div>
                
                {tour.discount && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center mb-4">
                    <span className="text-yellow-800 font-semibold">{tour.discount} para reservas realizadas este mes</span>
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Próximas salidas:</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {tour.startDates.map((date, index) => (
                      <div 
                        key={index} 
                        className="border border-gray-200 rounded p-2 text-center text-sm hover:border-red-300 cursor-pointer transition-colors"
                      >
                        {date}
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white mb-4">
                  Reservar ahora
                </Button>
                
                <Button variant="outline" className="w-full mb-6">
                  Solicitar información
                </Button>
                
                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center">
                      <Shield className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-sm">Cancelación flexible</span>
                    </div>
                    <span className="text-sm text-green-600 font-medium">Incluido</span>
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center">
                      <Compass className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-sm">Guía en español</span>
                    </div>
                    <span className="text-sm text-green-600 font-medium">Incluido</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <Camera className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-sm">Excursiones diarias</span>
                    </div>
                    <span className="text-sm text-green-600 font-medium">Incluido</span>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg mt-6">
                  <p className="text-sm text-gray-600">
                    ¿Necesitas ayuda? Contáctanos en <a href="tel:+41123456789" className="text-red-600 font-medium">+41 123 456 789</a> o por <a href="mailto:info@descubresuiza.com" className="text-red-600 font-medium">email</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default TourDetail;
