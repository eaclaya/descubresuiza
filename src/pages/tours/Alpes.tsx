
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Wifi,
  Car,
  User,
  Hotel,
  Coffee,
  Clock,
  MapPin,
  Mountain,
  Info,
  Camera,
  Activity,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import TourImages from "@/components/tours/TourImages";
import TourItinerary from "@/components/tours/TourItinerary";
import TourMap from "@/components/tours/TourMap";
import TourPricing from "@/components/tours/TourPricing";
import { TourPlan, ItineraryStop, Coordinates, MapStop } from "@/components/tours/types";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const AlpesTour = () => {
  const [activeTab, setActiveTab] = useState("descripcion");
  
  // Imágenes del tour (reemplazar con las imágenes reales del tour de los Alpes)
  const tourImages = [
    "/lovable-uploads/1adeb2a6-5d6f-4ae2-8f5c-1877cb40268e.png", // Lago Lungern
    "/lovable-uploads/41b33b7d-51d9-4779-be07-89a7d5a6fe16.png", // Giessbach Falls
    "/lovable-uploads/60130944-7953-4dc1-b8bb-d0a6e7719167.png", // Grindelwald
    "/lovable-uploads/b78ed0b9-6570-4415-bd64-8395c90333b9.png", // Lauterbrunnen
    "/lovable-uploads/3fc61a71-1403-4ff6-896b-71667f9a9b89.png", // Vista de los Alpes
  ];

  // Itinerario del tour
  const tourItinerary: ItineraryStop[] = [
    {
      title: "Zurich (Inicio)",
      description: "Tras la recogida de todos los clientes, iniciamos el día en Zurich y nos dirigimos hacia el Lago Lungern. Se realizará una breve parada de 15 minutos en Owi Land, una estación de servicio con impresionantes vistas, ideal para un descanso o para comprar algo rápido.",
      duration: "2 horas",
      icon: <MapPin className="h-5 w-5" />,
    },
    {
      title: "Lungern",
      description: "Comenzamos el tour en el Lago Lungern, conocido por sus aguas turquesas y su entorno natural.",
      duration: "15 minutos",
      icon: <MapPin className="h-5 w-5" />,
    },
    {
      title: "Giessbach Falls",
      description: "Caminata corta hasta las Cataratas de Giessbach para disfrutar de vistas espectaculares al lago y al histórico Hotel Giessbach.",
      duration: "1 hora • Entrada incluida",
      icon: <Activity className="h-5 w-5" />,
      includesEntry: true,
    },
    {
      title: "Grindelwald",
      description: "Llegada a Grindelwald, donde podrás tomar un teleférico para disfrutar de vistas panorámicas (entrada al teleférico no incluida) o explorar el encantador pueblo, hacer compras y degustar la oferta gastronómica local.",
      duration: "2 horas",
      icon: <Mountain className="h-5 w-5" />,
    },
    {
      title: "Lauterbrunnen",
      description: "Visita al pintoresco pueblo de Lauterbrunnen, famoso por sus 72 cascadas y paisajes alpinos. El tiempo de parada puede variar según la época del año.",
      duration: "30 minutos",
      icon: <MapPin className="h-5 w-5" />,
    },
    {
      title: "Zurich (Regreso)",
      description: "Tras un día lleno de emociones, regresamos a Zurich y devolvemos a los clientes en su alojamiento.",
      duration: "2 horas",
      icon: <MapPin className="h-5 w-5" />,
    }
  ];

  // Coordenadas de las ubicaciones para el mapa
  const mapCoordinates: {
    center: Coordinates;
    stops: MapStop[];
  } = {
    center: { lat: 46.7865, lng: 8.3093 }, // Coordenadas aproximadas del centro de los Alpes suizos
    stops: [
      {
        name: "Zurich",
        coordinates: { lat: 47.3769, lng: 8.5417 },
      },
      {
        name: "Lago Lungern",
        coordinates: { lat: 46.7865, lng: 8.1568 },
      },
      {
        name: "Cataratas de Giessbach",
        coordinates: { lat: 46.7364, lng: 8.0315 },
      },
      {
        name: "Grindelwald",
        coordinates: { lat: 46.6246, lng: 8.0337 },
      },
      {
        name: "Lauterbrunnen",
        coordinates: { lat: 46.5937, lng: 7.9082 },
      }
    ],
  };

  // Planes del tour
  const tourPlans: TourPlan[] = [
    {
      id: "alpes-group",
      name: "Tour de los Alpes (Grupo)",
      regularPrice: 250,
      discountPrice: 220,
      description: "Tour en grupo con un máximo de 7 personas. Incluye todas las paradas descritas en el itinerario.",
      type: "grupal",
      maxPeople: 7,
      isPromoted: true
    },
    {
      id: "alpes-private",
      name: "Tour de los Alpes (Privado)",
      regularPrice: 1100,
      discountPrice: 950,
      description: "Tour privado exclusivo para tu grupo (hasta 6 personas). Incluye todas las paradas descritas en el itinerario.",
      type: "privado",
      maxPeople: 6,
    },
    {
      id: "alpes-photo",
      name: "Tour de los Alpes (Privado + Sesión Fotográfica)",
      regularPrice: 1400,
      discountPrice: 1250,
      description: "Tour privado exclusivo con sesión fotográfica profesional incluida para inmortalizar tus momentos en los Alpes suizos.",
      type: "privado-foto",
      maxPeople: 6,
    }
  ];

  return (
    <>
      <Helmet>
        <title>Tour de los Alpes Suizos | Descubre Suiza</title>
        <meta name="description" content="Descubre los majestuosos Alpes Suizos con nuestro tour guiado. Visita el Lago Lungern, las Cataratas de Giessbach, Grindelwald y Lauterbrunnen en un día inolvidable." />
      </Helmet>

      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Inicio</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/tours">Tours</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Tour de los Alpes Suizos</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Tour de los Alpes Suizos</h1>
            
            {/* Galería de imágenes */}
            <TourImages images={tourImages} title="Tour de los Alpes Suizos" />
            
            {/* Contenido con pestañas */}
            <div className="mt-8">
              <Tabs defaultValue="descripcion" value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="descripcion">Descripción</TabsTrigger>
                  <TabsTrigger value="itinerario">Itinerario</TabsTrigger>
                  <TabsTrigger value="mapa">Mapa</TabsTrigger>
                </TabsList>
                
                <TabsContent value="descripcion" className="mt-6">
                  <div className="prose max-w-none">
                    <h2 className="text-2xl font-bold mb-4">Descripción General</h2>
                    <p className="mb-4">
                      Te acompañamos a hacer realidad tu sueño de explorar los Alpes suizos. Durante el tour, tendrás la oportunidad de descubrir algunos de los destinos más espectaculares de la región. Visitaremos el Lago Lungern, famoso por sus aguas turquesas y cristalinas, rodeado de frondosos bosques y majestuosas montañas, ideal para tomar fotografías y disfrutar de la naturaleza.
                    </p>
                    <p className="mb-4">
                      Luego, realizaremos una breve caminata hasta las Cataratas de Giessbach, donde podrás admirar las impresionantes vistas al lago y al encantador Hotel Giessbach. Continuaremos hacia Grindelwald, un pintoresco pueblo alpino situado en la región de Jungfrau, conocido por su paisaje montañoso y su proximidad a la cara norte del Eiger, donde podrás disfrutar de vistas panorámicas en teleférico, hacer compras o relajarte en un entorno único.
                    </p>
                    <p className="mb-6">
                      Finalmente, llegaremos a Lauterbrunnen, un valle espectacular con 72 cascadas, acantilados y praderas exuberantes, ideal para un paseo relajante y para apreciar la belleza natural del lugar. Estos destinos han sido cuidadosamente seleccionados para ofrecerte lo mejor de Suiza, y, si lo deseas, podemos personalizar el itinerario añadiendo o eliminando paradas según tus intereses.
                    </p>
                    <p>
                      Nuestros tours se realizan en vehículos tipo Van con capacidad para un máximo de 7 personas, lo que nos permite acceder a lugares inalcanzables en autobús. Además, hablamos inglés, español y alemán, asegurando una comunicación fluida durante todo el recorrido. Mantenemos una comunicación constante desde el momento de tu reserva para resolver cualquier inquietud y ajustar el itinerario a tus necesidades.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                        <h3 className="text-lg font-bold mb-3 flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                          Servicios Incluidos
                        </h3>
                        <ul className="space-y-2">
                          <li className="flex items-start">
                            <Wifi className="w-4 h-4 text-gray-600 mr-2 mt-1" />
                            <span>Conexión Wi-Fi a bordo.</span>
                          </li>
                          <li className="flex items-start">
                            <Car className="w-4 h-4 text-gray-600 mr-2 mt-1" />
                            <span>Vehículo con aire acondicionado.</span>
                          </li>
                          <li className="flex items-start">
                            <User className="w-4 h-4 text-gray-600 mr-2 mt-1" />
                            <span>Guía conductor y atención personalizada.</span>
                          </li>
                          <li className="flex items-start">
                            <Hotel className="w-4 h-4 text-gray-600 mr-2 mt-1" />
                            <span>Recogida en el hotel.</span>
                          </li>
                          <li className="flex items-start">
                            <Info className="w-4 h-4 text-gray-600 mr-2 mt-1" />
                            <span>Entrada a Giessbach Falls.</span>
                          </li>
                        </ul>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                        <h3 className="text-lg font-bold mb-3 flex items-center">
                          <XCircle className="w-5 h-5 text-red-600 mr-2" />
                          Servicios No Incluidos
                        </h3>
                        <ul className="space-y-2">
                          <li className="flex items-start">
                            <Coffee className="w-4 h-4 text-gray-600 mr-2 mt-1" />
                            <span>Almuerzo y cena.</span>
                          </li>
                          <li className="flex items-start">
                            <Info className="w-4 h-4 text-gray-600 mr-2 mt-1" />
                            <span>Propinas.</span>
                          </li>
                          <li className="flex items-start">
                            <Mountain className="w-4 h-4 text-gray-600 mr-2 mt-1" />
                            <span>Teleféricos en Grindelwald (entrada no incluida).</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="itinerario" className="mt-6">
                  <h2 className="text-2xl font-bold mb-4">Itinerario del Tour</h2>
                  <p className="text-gray-600 mb-6">
                    A continuación, encontrarás el programa detallado de nuestro Tour de los Alpes Suizos.
                    <span className="block text-sm text-gray-500 mt-1">*Los horarios pueden variar según las condiciones climáticas o eventos especiales.</span>
                  </p>
                  
                  <TourItinerary items={tourItinerary} />
                </TabsContent>
                
                <TabsContent value="mapa" className="mt-6">
                  <h2 className="text-2xl font-bold mb-4">Recorrido del Tour</h2>
                  <p className="text-gray-600 mb-6">
                    Este mapa muestra los principales puntos de interés que visitaremos durante nuestro Tour de los Alpes Suizos.
                  </p>
                  
                  <div className="h-[500px] rounded-lg overflow-hidden">
                    <TourMap center={mapCoordinates.center} stops={mapCoordinates.stops} />
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
          
          <div>
            {/* Planes y precios */}
            <TourPricing 
              plans={tourPlans} 
              tourId="tour-alpes-suizos" 
              tourTitle="Tour de los Alpes Suizos" 
            />
            
            <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <h3 className="font-bold text-lg mb-2">¿Preguntas sobre este tour?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Contáctanos para resolver cualquier duda o solicitar información adicional.
              </p>
              <Button className="w-full" asChild>
                <Link to="/contacto">Contactar</Link>
              </Button>
            </div>
            
            <div className="mt-8 p-4 bg-red-50 rounded-lg border border-red-100">
              <div className="flex items-start space-x-4">
                <Clock className="text-red-600 h-8 w-8 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Duración aproximada</h3>
                  <p className="text-sm text-gray-700">
                    Este tour tiene una duración aproximada de 8 horas, incluyendo todos los traslados y paradas.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-start space-x-4">
                <Camera className="text-blue-600 h-8 w-8 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Consejos para fotografía</h3>
                  <p className="text-sm text-gray-700">
                    Los Alpes suizos ofrecen paisajes espectaculares. Te recomendamos traer tu cámara con batería cargada y espacio suficiente para capturar estos momentos únicos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default AlpesTour;
