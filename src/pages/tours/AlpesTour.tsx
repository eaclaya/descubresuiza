import React from 'react';
import { Helmet } from "react-helmet-async";
import { Clock, Calendar, Users, Star, CheckCircle2, X, Mountain, Droplets, Camera, MapPin, Info } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TourImages from "@/components/tours/TourImages";
import TourPricing from "@/components/tours/TourPricing";
import TourItinerary from "@/components/tours/TourItinerary";
import TourMap from "@/components/tours/TourMap";

const AlpesTour = () => {
  // Imágenes del tour
  const tourImages = [
    "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png", // Vista de los Alpes
    "/lovable-uploads/3a2a2b16-bd91-45ae-a330-6d25b4ccffb0.png", // Lago Lungern
    "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg", // Cataratas de Giessbach
    "/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png", // Grindelwald
    "/lovable-uploads/1adeb2a6-5d6f-4ae2-8f5c-1877cb40268e.png", // Lauterbrunnen
  ];

  // Información del tour
  const tourId = "alpes-suizos-tour";
  const tourTitle = "Tour de los Alpes Suizos";
  
  // Paradas del itinerario
  const itineraryStops = [
    {
      id: "zurich-inicio",
      title: "Zurich (Inicio)",
      duration: "2 horas",
      description: "Tras la recogida de todos los clientes, iniciamos el día en Zurich y nos dirigimos hacia el Lago Lungern. Se realizará una breve parada de 15 minutos en Owi Land, una estación de servicio con impresionantes vistas, ideal para un descanso o para comprar algo rápido.",
      imageUrl: "/lovable-uploads/e4cc72a9-c5a0-420d-8e2e-8aedca4461de.png",
    },
    {
      id: "lungern",
      title: "Lungern",
      duration: "15 minutos",
      description: "Comenzamos el tour en el Lago Lungern, conocido por sus aguas turquesas y su entorno natural.",
      imageUrl: "/lovable-uploads/3a2a2b16-bd91-45ae-a330-6d25b4ccffb0.png",
      rating: 4.8,
      reviewCount: 240,
    },
    {
      id: "giessbach",
      title: "Giessbach Falls",
      duration: "1 hora",
      description: "Caminata corta hasta las Cataratas de Giessbach para disfrutar de vistas espectaculares al lago y al histórico Hotel Giessbach.",
      imageUrl: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
      rating: 4.9,
      reviewCount: 320,
      includesEntry: true,
    },
    {
      id: "grindelwald",
      title: "Grindelwald",
      duration: "2 horas",
      description: "Llegada a Grindelwald, donde podrás tomar un teleférico para disfrutar de vistas panorámicas (entrada al teleférico no incluida) o explorar el encantador pueblo, hacer compras y degustar la oferta gastronómica local.",
      imageUrl: "/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png",
      rating: 4.7,
      reviewCount: 518,
    },
    {
      id: "lauterbrunnen",
      title: "Lauterbrunnen",
      duration: "30 minutos",
      description: "Visita al pintoresco pueblo de Lauterbrunnen, famoso por sus 72 cascadas y paisajes alpinos. El tiempo de parada puede variar según la época del año.",
      imageUrl: "/lovable-uploads/1adeb2a6-5d6f-4ae2-8f5c-1877cb40268e.png",
      rating: 4.9,
      reviewCount: 486,
    },
    {
      id: "zurich-regreso",
      title: "Zurich (Regreso)",
      duration: "2 horas",
      description: "Tras un día lleno de emociones, regresamos a Zurich y devolvemos a los clientes en su alojamiento.",
      imageUrl: "/lovable-uploads/e4cc72a9-c5a0-420d-8e2e-8aedca4461de.png",
    },
  ];

  // Características destacadas
  const highlights = [
    {
      icon: <Mountain className="h-5 w-5 text-red-600" />,
      title: "Paisajes alpinos",
      description: "Disfruta de las impresionantes vistas de los Alpes suizos y sus pueblos pintorescos."
    },
    {
      icon: <Droplets className="h-5 w-5 text-red-600" />,
      title: "Cataratas de Giessbach",
      description: "Visita las famosas cascadas con vistas espectaculares al lago y al histórico hotel."
    },
    {
      icon: <Camera className="h-5 w-5 text-red-600" />,
      title: "Oportunidades fotográficas",
      description: "Captura momentos en algunos de los paisajes más impresionantes de Suiza."
    },
    {
      icon: <MapPin className="h-5 w-5 text-red-600" />,
      title: "Valle de Lauterbrunnen",
      description: "Explora uno de los valles más bellos de Suiza con sus 72 cascadas."
    },
  ];

  // Ubicaciones para el mapa
  const mapLocations = [
    {
      id: "zurich",
      name: "Zurich",
      description: "Punto de inicio y fin del recorrido",
      coordinates: { lat: 47.3769, lng: 8.5417 }
    },
    {
      id: "lungern",
      name: "Lago Lungern",
      description: "Parada con vistas al lago de aguas turquesas",
      coordinates: { lat: 46.7856, lng: 8.1543 }
    },
    {
      id: "giessbach",
      name: "Cataratas de Giessbach",
      description: "Cascada espectacular junto al lago",
      coordinates: { lat: 46.7394, lng: 8.0308 }
    },
    {
      id: "grindelwald",
      name: "Grindelwald",
      description: "Pintoresco pueblo alpino",
      coordinates: { lat: 46.6244, lng: 8.0344 }
    },
    {
      id: "lauterbrunnen",
      name: "Lauterbrunnen",
      description: "Valle con 72 cascadas",
      coordinates: { lat: 46.5936, lng: 7.9081 }
    }
  ];

  // Planes de tour
  const tourPlans = [
    {
      id: "alpes-group",
      name: "Tour de los Alpes (Grupo)",
      regularPrice: 250.00,
      discountPrice: 220.00,
      description: "Tour en grupo con guía, máximo 7 personas. Incluye entrada a Giessbach Falls.",
      type: "grupal" as const,
      maxPeople: 7,
      isPromoted: true
    },
    {
      id: "alpes-private",
      name: "Tour de los Alpes (Privado)",
      regularPrice: 1100.00,
      discountPrice: 950.00,
      description: "Tour privado exclusivo para ti y tus acompañantes. Incluye entrada a Giessbach Falls.",
      type: "privado" as const,
      maxPeople: 7
    },
    {
      id: "alpes-private-photo",
      name: "Tour de los Alpes (Privado + Sesión Fotográfica)",
      regularPrice: 1400.00,
      discountPrice: 1250.00,
      description: "Tour privado con sesión fotográfica profesional. Incluye entrada a Giessbach Falls y copia digital de todas las fotos.",
      type: "privado-foto" as const,
      maxPeople: 7
    }
  ];

  return (
    <>
      <Helmet>
        <title>{tourTitle} | Descubre Suiza</title>
        <meta name="description" content="Descubre la belleza de los Alpes suizos con nuestro tour especializado. Visita lagos cristalinos, cascadas espectaculares, y pueblos alpinos encantadores." />
      </Helmet>

      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/tours">Tours</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{tourTitle}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        
        {/* Título y calificación */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{tourTitle}</h1>
            <div className="flex items-center mt-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-sm font-medium ml-2">5.0</span>
              <span className="text-sm text-gray-600 ml-1">(58 reseñas)</span>
            </div>
          </div>
          
          <div className="flex items-center">
            <Badge variant="outline" className="flex items-center gap-1 py-1">
              <Clock className="h-3.5 w-3.5" /> Duración: 8 horas
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1 py-1 ml-2">
              <Calendar className="h-3.5 w-3.5" /> Disponible todos los días
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1 py-1 ml-2">
              <Users className="h-3.5 w-3.5" /> Máx. 7 personas
            </Badge>
          </div>
        </div>
        
        {/* Imágenes del tour */}
        <div className="mb-8">
          <TourImages images={tourImages} title={tourTitle} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contenido principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Descripción general */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Descripción General</h2>
              <div className="prose prose-slate max-w-none">
                <p className="mb-4">
                  Te acompañamos a hacer realidad tu sueño de explorar los Alpes suizos. Durante el tour, tendrás la oportunidad de descubrir algunos de los destinos más espectaculares de la región. Visitaremos el Lago Lungern, famoso por sus aguas turquesas y cristalinas, rodeado de frondosos bosques y majestuosas montañas, ideal para tomar fotografías y disfrutar de la naturaleza.
                </p>
                <p className="mb-4">
                  Luego, realizaremos una breve caminata hasta las Cataratas de Giessbach, donde podrás admirar las impresionantes vistas al lago y al encantador Hotel Giessbach. Continuaremos hacia Grindelwald, un pintoresco pueblo alpino situado en la región de Jungfrau, conocido por su paisaje montañoso y su proximidad a la cara norte del Eiger, donde podrás disfrutar de vistas panorámicas en teleférico, hacer compras o relajarte en un entorno único.
                </p>
                <p>
                  Finalmente, llegaremos a Lauterbrunnen, un valle espectacular con 72 cascadas, acantilados y praderas exuberantes, ideal para un paseo relajante y para apreciar la belleza natural del lugar. Estos destinos han sido cuidadosamente seleccionados para ofrecerte lo mejor de Suiza, y, si lo deseas, podemos personalizar el itinerario añadiendo o eliminando paradas según tus intereses.
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <p className="text-sm">
                    Nuestros tours se realizan en vehículos tipo Van con capacidad para un máximo de 7 personas, lo que nos permite acceder a lugares inalcanzables en autobús. Además, hablamos inglés, español y alemán, asegurando una comunicación fluida durante todo el recorrido. Mantenemos una comunicación constante desde el momento de tu reserva para resolver cualquier inquietud y ajustar el itinerario a tus necesidades.
                  </p>
                </div>
              </div>
            </section>
            
            {/* Características destacadas */}
            <section className="pt-2">
              <h2 className="text-2xl font-bold mb-4">Características Destacadas</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights.map((highlight, index) => (
                  <Card key={index}>
                    <CardContent className="p-4 flex items-start">
                      <div className="mr-4 mt-1">{highlight.icon}</div>
                      <div>
                        <h3 className="font-semibold">{highlight.title}</h3>
                        <p className="text-sm text-gray-600">{highlight.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
            
            {/* Itinerario */}
            <section className="pt-2">
              <TourItinerary stops={itineraryStops} />
            </section>
            
            {/* Mapa */}
            <section className="pt-2 h-[500px]">
              <TourMap center={mapLocations[0].coordinates} locations={mapLocations} />
            </section>
          </div>
          
          {/* Barra lateral */}
          <div>
            {/* Precios y planes */}
            <div className="sticky top-24">
              <TourPricing plans={tourPlans} tourId={tourId} tourTitle={tourTitle} />
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default AlpesTour;
