
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Calendar, Clock, Users, ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage
} from "@/components/ui/breadcrumb";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TourMap from "@/components/tours/TourMap";
import TourPricing from "@/components/tours/TourPricing";
import TourImages from "@/components/tours/TourImages";
import TourItinerary from "@/components/tours/TourItinerary";
import TourBookingForm from "@/components/tours/TourBookingForm";
import { TourPlan, Coordinates, ItineraryItem } from "@/components/tours/types";

const ZurichTour = () => {
  // Mover al inicio de la página cuando se carga
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Datos del tour
  const tour = {
    id: "zurich-city-tour",
    title: "Tour por la Ciudad de Zurich",
    description: "Descubre la belleza y la historia de Zurich, la ciudad más grande de Suiza, en este tour guiado que abarca los puntos más emblemáticos y joyas ocultas de esta vibrante metrópolis.",
    duration: "4 horas",
    location: "Zurich",
    groupSize: "1-7 personas",
    startingPrice: 220,
    rating: 4.9,
    reviewCount: 124,
    images: [
      "/lovable-uploads/580a6fda-cb7f-4aa5-91d2-9deb817528f0.png", 
      "/lovable-uploads/3d89df83-cdb0-415b-895d-34eceff799e8.png",
      "/lovable-uploads/4bad000a-8131-4131-b5db-6e347627ae58.png",
      "/lovable-uploads/1adeb2a6-5d6f-4ae2-8f5c-1877cb40268e.png"
    ],
    itinerary: [
      {
        title: "Grossmünster",
        description: "Comenzamos nuestro recorrido en la emblemática iglesia Grossmünster, uno de los símbolos más reconocibles de Zurich. Aprende sobre su rica historia que se remonta al siglo XII y su importancia durante la Reforma Protestante.",
        duration: "45 minutos"
      },
      {
        title: "Bahnhofstrasse",
        description: "Continuamos por la famosa Bahnhofstrasse, una de las calles comerciales más exclusivas del mundo. Disfruta de un paseo por esta elegante avenida llena de boutiques de lujo y edificios históricos.",
        duration: "30 minutos"
      },
      {
        title: "Lago de Zurich",
        description: "Llegamos al hermoso Lago de Zurich para disfrutar de vistas panorámicas de la ciudad y las montañas circundantes. Aprende sobre la importancia del lago para la historia y desarrollo de la ciudad.",
        duration: "45 minutos"
      },
      {
        title: "Casco Antiguo (Altstadt)",
        description: "Exploramos las encantadoras calles adoquinadas del casco antiguo de Zurich, donde cada esquina cuenta una historia. Visitaremos lugares históricos como la iglesia de San Pedro con el reloj de torre más grande de Europa.",
        duration: "1 hora"
      },
      {
        title: "Parada para café",
        description: "Hacemos una pausa en una cafetería tradicional suiza para disfrutar de un café y pastelería local mientras comentamos lo visto hasta el momento.",
        duration: "30 minutos"
      },
      {
        title: "Lindenhof",
        description: "Finalizamos en el Lindenhof, un parque elevado que ofrece las mejores vistas panorámicas de la ciudad. Este lugar histórico fue el sitio de la antigua fortaleza romana y posteriormente del palacio imperial carolingio.",
        duration: "30 minutos"
      }
    ],
    mapCoordinates: {
      lng: 8.5417, 
      lat: 47.3769,
      zoom: 14
    },
    highlights: [
      "Visita guiada por los principales monumentos de Zurich",
      "Descubre la historia y cultura de la ciudad más grande de Suiza",
      "Explora el pintoresco casco antiguo con un guía local",
      "Admira las vistas panorámicas del Lago de Zurich",
      "Tiempo para fotografías en los lugares más emblemáticos"
    ],
    included: [
      "Guía privado en español",
      "Tour a pie por el centro histórico",
      "Recogida en el hotel (si está en el centro)",
      "Mapa de la ciudad",
      "Recomendaciones personalizadas"
    ],
    notIncluded: [
      "Entradas a monumentos o atracciones",
      "Comidas y bebidas",
      "Transporte público (si es necesario)",
      "Propinas (opcionales)"
    ],
    plans: [
      {
        id: "basic",
        name: "Tour Básico",
        price: 220,
        discountPrice: 199,
        regularPrice: 220,
        description: "Tour básico por Zurich",
        features: [
          "4 horas de tour privado",
          "Guía en español",
          "Recogida en hotel céntrico",
          "Grupos de hasta 4 personas"
        ],
        popular: false,
        type: "basic",
        maxPeople: 4
      },
      {
        id: "premium",
        name: "Tour Premium",
        price: 350,
        discountPrice: 299,
        regularPrice: 350,
        description: "Tour premium con extras",
        features: [
          "6 horas de tour privado",
          "Guía en español",
          "Recogida en hotel céntrico",
          "Ticket de transporte público incluido",
          "Entrada al mirador de Grossmünster",
          "Grupos de hasta 7 personas",
          "Café y pastel incluidos"
        ],
        popular: true,
        type: "premium",
        maxPeople: 7
      },
      {
        id: "deluxe",
        name: "Tour Deluxe",
        price: 499,
        discountPrice: 450,
        regularPrice: 499,
        description: "Experiencia completa de lujo",
        features: [
          "Tour Premium completo",
          "Traslado en vehículo privado",
          "Almuerzo en restaurante tradicional",
          "Paseo en barco por el lago (1 hora)",
          "Regalo recuerdo exclusivo",
          "Servicio fotográfico profesional"
        ],
        popular: false,
        type: "deluxe",
        maxPeople: 7
      }
    ]
  };

  // Animaciones
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>{tour.title} | Descubre Suiza</title>
        <meta name="description" content={tour.description} />
      </Helmet>

      <Navbar />

      <main className="min-h-screen">
        {/* Hero Section */}
        <div className="relative h-[50vh] md:h-[60vh] bg-cover bg-center" style={{ backgroundImage: `url(${tour.images[0]})` }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex flex-col justify-center p-6 md:p-12 lg:p-24">
            <motion.div 
              className="max-w-5xl mx-auto text-white"
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="mb-4">
                <Breadcrumb className="text-white/80">
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="/" asChild>
                        <Link to="/">Inicio</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink href="/tours" asChild>
                        <Link to="/tours">Tours</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>{tour.title}</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                {tour.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{tour.location}</span>
                </div>
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="text-sm">{tour.duration}</span>
                </div>
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Users className="h-4 w-4 mr-1" />
                  <span className="text-sm">{tour.groupSize}</span>
                </div>
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="text-sm">Disponible todo el año</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Columna de información */}
            <div className="lg:col-span-2 space-y-12">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                variants={fadeIn}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <h2 className="text-2xl font-bold mb-4">Descripción del Tour</h2>
                <p className="text-gray-700 mb-6">
                  {tour.description}
                </p>
                
                <h3 className="text-xl font-bold mb-3">Puntos Destacados</h3>
                <ul className="list-disc pl-5 mb-6 space-y-2">
                  {tour.highlights.map((highlight, index) => (
                    <li key={index} className="text-gray-700">{highlight}</li>
                  ))}
                </ul>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-bold mb-3">Incluido</h3>
                    <ul className="space-y-2">
                      {tour.included.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-green-500 mr-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold mb-3">No Incluido</h3>
                    <ul className="space-y-2">
                      {tour.notIncluded.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-red-500 mr-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
              
              {/* Galería de imágenes */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                variants={fadeIn}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold mb-4">Galería de Imágenes</h2>
                <TourImages images={tour.images} title={tour.title} />
              </motion.div>
              
              {/* Itinerario */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                variants={fadeIn}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold mb-4">Itinerario</h2>
                <TourItinerary items={tour.itinerary as ItineraryItem[]} />
              </motion.div>
              
              {/* Mapa */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                variants={fadeIn}
                viewport={{ once: true }}
                className="h-[400px]"
              >
                <h2 className="text-2xl font-bold mb-4">Ubicación</h2>
                <TourMap 
                  center={{ lng: tour.mapCoordinates.lng, lat: tour.mapCoordinates.lat }} 
                  zoom={tour.mapCoordinates.zoom} 
                  className="h-[400px] rounded-lg overflow-hidden"
                />
              </motion.div>
            </div>
            
            {/* Columna lateral - Reservas */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeIn}
                  viewport={{ once: true }}
                >
                  {/* Precios */}
                  <TourPricing 
                    tourId={tour.id} 
                    tourTitle={tour.title}
                    plans={tour.plans}
                  />
                </motion.div>
                
                <div className="mt-8">
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    variants={fadeIn}
                    viewport={{ once: true }}
                  >
                    {/* Formulario de reserva */}
                    <TourBookingForm 
                      tourId={tour.id}
                      tourTitle={tour.title}
                      planId={tour.plans[0].id}
                      planName={tour.plans[0].name}
                      price={tour.plans[0].price}
                    />
                  </motion.div>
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

export default ZurichTour;
