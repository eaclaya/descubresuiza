
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AddToCartButton from "@/components/tours/AddToCartButton";
import TourPricing from "@/components/tours/TourPricing";
import TourItinerary from "@/components/tours/TourItinerary";
import TourImages from "@/components/tours/TourImages";
import TourBookingForm from "@/components/tours/TourBookingForm";
import TourMap from "@/components/tours/TourMap";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { 
  Calendar, 
  Clock, 
  Users, 
  Globe, 
  CheckCircle, 
  Star, 
  BarChart4, 
  HelpCircle
} from "lucide-react";

const PackTourPage = () => {
  const { toast } = useToast();
  const [selectedTour, setSelectedTour] = useState("basic");
  
  const packOptions = {
    basic: {
      name: "Pack Básico",
      price: 999,
      duration: "5 días / 4 noches",
      description: "Una introducción perfecta a lo mejor de Suiza, incluyendo Zúrich, los Alpes y el Lago de los Cuatro Cantones.",
      highlights: [
        "Tour guiado por Zúrich (1 día completo)",
        "Excursión a los Alpes Suizos (Monte Titlis)",
        "Paseo en barco por el Lago de los Cuatro Cantones",
        "4 noches de alojamiento en hoteles 3*",
        "Transporte en vehículos confortables",
        "Guía en español"
      ],
      itinerary: [
        {
          day: 1,
          title: "Llegada a Zúrich",
          description: "Recogida en el aeropuerto y traslado al hotel. Tiempo libre para explorar la ciudad por tu cuenta.",
          image: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg"
        },
        {
          day: 2,
          title: "Tour por Zúrich",
          description: "Visita guiada por los principales atractivos de Zúrich, incluyendo el casco antiguo, la Bahnhofstrasse y el lago.",
          image: "/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png"
        },
        {
          day: 3,
          title: "Excursión al Monte Titlis",
          description: "Día completo en los Alpes, subiendo en teleférico al Monte Titlis y visitando la ciudad de Lucerna.",
          image: "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png"
        },
        {
          day: 4,
          title: "Lago de los Cuatro Cantones",
          description: "Paseo en barco por el lago y tiempo libre para disfrutar de los paisajes y la tranquilidad.",
          image: "/lovable-uploads/e239a4bd-5a81-4c2f-9048-3b64749b5617.png"
        },
        {
          day: 5,
          title: "Regreso",
          description: "Tiempo libre por la mañana y traslado al aeropuerto para tu vuelo de regreso.",
          image: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
        }
      ]
    },
    premium: {
      name: "Pack Premium",
      price: 1399,
      duration: "6 días / 5 noches",
      description: "Una experiencia más completa con excursiones adicionales y alojamientos de mayor categoría.",
      highlights: [
        "Tour guiado por Zúrich (1 día completo)",
        "Excursión a los Alpes Suizos (Jungfraujoch)",
        "Paseo en barco por el Lago de los Cuatro Cantones",
        "Visita a Berna, capital de Suiza",
        "5 noches de alojamiento en hoteles 4*",
        "Transporte en vehículos premium",
        "Guía en español y algunas comidas incluidas"
      ],
      itinerary: [
        {
          day: 1,
          title: "Llegada a Zúrich",
          description: "Recogida en el aeropuerto y traslado al hotel. Cóctel de bienvenida y paseo orientativo.",
          image: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg"
        },
        {
          day: 2,
          title: "Tour por Zúrich",
          description: "Visita guiada por Zúrich, incluyendo un crucero por el lago y entrada al Museo Nacional.",
          image: "/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png"
        },
        {
          day: 3,
          title: "Excursión a Jungfraujoch",
          description: "Viaje en tren panorámico a Jungfraujoch - Top of Europe, una experiencia inolvidable en los Alpes.",
          image: "/lovable-uploads/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png"
        },
        {
          day: 4,
          title: "Lago de los Cuatro Cantones",
          description: "Paseo en barco privado por el lago y visita a la ciudad medieval de Lucerna.",
          image: "/lovable-uploads/e239a4bd-5a81-4c2f-9048-3b64749b5617.png"
        },
        {
          day: 5,
          title: "Berna",
          description: "Excursión a Berna, capital de Suiza y Patrimonio de la Humanidad, con su impresionante casco antiguo.",
          image: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png"
        },
        {
          day: 6,
          title: "Regreso",
          description: "Tiempo libre por la mañana y traslado al aeropuerto para tu vuelo de regreso.",
          image: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
        }
      ]
    },
    luxury: {
      name: "Pack Luxury",
      price: 2499,
      duration: "8 días / 7 noches",
      description: "La experiencia más completa y exclusiva para descubrir Suiza en su máximo esplendor, con atención personalizada y servicios premium.",
      highlights: [
        "Tours privados en todas las ciudades",
        "Excursiones VIP a los Alpes (Jungfraujoch y Gornergrat)",
        "Paseo en barco privado por el Lago de los Cuatro Cantones",
        "Visita a Berna, Ginebra y la región de Interlaken",
        "7 noches de alojamiento en hoteles 5*",
        "Transporte en vehículos de lujo",
        "Guía privado en español y todas las comidas incluidas",
        "Experiencia gastronómica en restaurante con estrella Michelin"
      ],
      itinerary: [
        {
          day: 1,
          title: "Llegada a Zúrich",
          description: "Recogida VIP en el aeropuerto y traslado al hotel de lujo. Cena de bienvenida en restaurante selecto.",
          image: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg"
        },
        {
          day: 2,
          title: "Zúrich Exclusivo",
          description: "Tour privado por Zúrich con acceso VIP a atracciones cerradas al público general.",
          image: "/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png"
        },
        {
          day: 3,
          title: "Jungfraujoch en Primera Clase",
          description: "Viaje en vagón de primera clase a Jungfraujoch con acceso a áreas exclusivas.",
          image: "/lovable-uploads/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png"
        },
        {
          day: 4,
          title: "Lago de los Cuatro Cantones Privado",
          description: "Crucero privado por el lago con almuerzo a bordo y visita guiada a Lucerna.",
          image: "/lovable-uploads/e239a4bd-5a81-4c2f-9048-3b64749b5617.png"
        },
        {
          day: 5,
          title: "Berna y Región del Emmental",
          description: "Visita a la capital con guía especializado y tour por la región del famoso queso Emmental.",
          image: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png"
        },
        {
          day: 6,
          title: "Interlaken y Thun",
          description: "Día en la región de Interlaken con actividades personalizadas y crucero por el lago Thun.",
          image: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
        },
        {
          day: 7,
          title: "Zermatt y Gornergrat",
          description: "Excursión a Zermatt y subida al Gornergrat para contemplar el Matterhorn. Cena de despedida con estrella Michelin.",
          image: "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png"
        },
        {
          day: 8,
          title: "Regreso",
          description: "Desayuno gourmet y traslado VIP al aeropuerto.",
          image: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
        }
      ]
    }
  };
  
  const currentPack = packOptions[selectedTour as keyof typeof packOptions];

  return (
    <div className="container mx-auto py-8 px-4">
      <Helmet>
        <title>Pack Promocional | Descubre Suiza</title>
        <meta name="description" content="Descubre nuestros packs promocionales para visitar Suiza. Tours completos que incluyen las mejores experiencias del país alpino." />
      </Helmet>

      <div className="flex flex-col lg:flex-row gap-8 mb-8">
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Pack Promocional Descubre Suiza</h1>
            <p className="text-xl text-gray-600 mb-4">
              Descubre lo mejor de Suiza con estos paquetes diseñados para ofrecerte una experiencia completa.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <Badge variant="outline" className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {currentPack.duration}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                2-25 personas
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <Globe className="h-3.5 w-3.5" />
                Guía en español
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5" />
                4.9/5 (126 opiniones)
              </Badge>
            </div>
          </div>

          <TourImages 
            images={[
              "/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png",
              "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png",
              "/lovable-uploads/e239a4bd-5a81-4c2f-9048-3b64749b5617.png",
              "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png"
            ]}
            title="Pack Promocional Descubre Suiza"
          />

          <div className="mt-8">
            <Tabs defaultValue="overview">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Descripción</TabsTrigger>
                <TabsTrigger value="itinerary">Itinerario</TabsTrigger>
                <TabsTrigger value="includes">Incluye</TabsTrigger>
                <TabsTrigger value="faqs">FAQs</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-4">
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-2xl font-bold mb-4">Descripción del Pack {currentPack.name}</h2>
                    <p className="mb-6">{currentPack.description}</p>
                    
                    <h3 className="text-xl font-semibold mb-4">Aspectos destacados:</h3>
                    <ul className="space-y-2 mb-6">
                      {currentPack.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold mb-2">Nivel de actividad:</h3>
                      <div className="flex items-center">
                        <BarChart4 className="h-5 w-5 text-blue-600 mr-2" />
                        <div className="flex-1">
                          <div className="h-2 bg-gray-200 rounded-full">
                            <div 
                              className="h-2 bg-blue-600 rounded-full" 
                              style={{ width: selectedTour === "basic" ? "40%" : selectedTour === "premium" ? "60%" : "80%" }}
                            ></div>
                          </div>
                        </div>
                        <span className="ml-2 text-sm">
                          {selectedTour === "basic" ? "Moderado" : selectedTour === "premium" ? "Intermedio" : "Activo"}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="itinerary" className="mt-4">
                <TourItinerary itinerary={currentPack.itinerary} />
              </TabsContent>
              <TabsContent value="includes" className="mt-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-4 flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                          Incluido
                        </h3>
                        <ul className="space-y-2">
                          <li className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                            <span>Alojamiento según pack seleccionado</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                            <span>Traslados aeropuerto-hotel-aeropuerto</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                            <span>Transporte para todas las excursiones</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                            <span>Guía en español durante todo el recorrido</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                            <span>Entradas a todas las atracciones mencionadas</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                            <span>Seguro básico de viaje</span>
                          </li>
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold mb-4 flex items-center text-gray-500">
                          <span className="text-xl mr-2">×</span>
                          No incluido
                        </h3>
                        <ul className="space-y-2 text-gray-600">
                          <li className="flex items-start">
                            <span className="text-xl mr-2">×</span>
                            <span>Vuelos internacionales</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-xl mr-2">×</span>
                            <span>Comidas no especificadas en el itinerario</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-xl mr-2">×</span>
                            <span>Gastos personales y propinas</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-xl mr-2">×</span>
                            <span>Seguro de cancelación (opcional)</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-xl mr-2">×</span>
                            <span>Cualquier servicio no mencionado como incluido</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="faqs" className="mt-4">
                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <div>
                      <h3 className="flex items-center text-lg font-semibold mb-2">
                        <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                        ¿Cuál es la diferencia entre los packs?
                      </h3>
                      <p className="text-gray-700 ml-7">
                        Los packs se diferencian en la duración, categoría de alojamiento, número de excursiones incluidas y nivel de exclusividad de los servicios. El pack Luxury ofrece experiencias VIP y servicios personalizados.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="flex items-center text-lg font-semibold mb-2">
                        <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                        ¿Puedo personalizar alguno de los packs?
                      </h3>
                      <p className="text-gray-700 ml-7">
                        Sí, todos nuestros packs pueden ser personalizados según tus preferencias. Puedes añadir días, cambiar destinos o mejorar el alojamiento. Contáctanos para crear tu experiencia a medida.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="flex items-center text-lg font-semibold mb-2">
                        <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                        ¿Cuál es la política de cancelación?
                      </h3>
                      <p className="text-gray-700 ml-7">
                        Puedes cancelar hasta 30 días antes de la fecha de inicio con un reembolso del 90%. Las cancelaciones entre 15-29 días tienen un reembolso del 50%. Para cancelaciones posteriores no hay reembolso.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="flex items-center text-lg font-semibold mb-2">
                        <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                        ¿En qué ciudades son los alojamientos?
                      </h3>
                      <p className="text-gray-700 ml-7">
                        Para el Pack Básico, el alojamiento es en Zúrich durante todas las noches. En los Packs Premium y Luxury, las noches se distribuyen entre Zúrich, Lucerna e Interlaken para maximizar la experiencia.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="flex items-center text-lg font-semibold mb-2">
                        <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                        ¿Qué tamaño tienen los grupos?
                      </h3>
                      <p className="text-gray-700 ml-7">
                        El Pack Básico y Premium operan con grupos de hasta 25 personas. El Pack Luxury está diseñado como una experiencia más exclusiva con grupos de máximo 12 personas o como tour privado.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        
        <div className="lg:w-96">
          <div className="sticky top-24">
            <div className="bg-white border-2 rounded-xl overflow-hidden mb-6">
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4">Elige tu Pack</h3>
                
                <div className="space-y-4 mb-6">
                  <div 
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${selectedTour === 'basic' ? 'border-red-600 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                    onClick={() => setSelectedTour('basic')}
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Pack Básico</h4>
                      <span className="font-bold">999€</span>
                    </div>
                    <p className="text-sm text-gray-600">5 días / 4 noches</p>
                  </div>
                  
                  <div 
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${selectedTour === 'premium' ? 'border-red-600 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                    onClick={() => setSelectedTour('premium')}
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Pack Premium</h4>
                      <span className="font-bold">1.399€</span>
                    </div>
                    <p className="text-sm text-gray-600">6 días / 5 noches</p>
                  </div>
                  
                  <div 
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${selectedTour === 'luxury' ? 'border-red-600 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
                    onClick={() => setSelectedTour('luxury')}
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Pack Luxury</h4>
                      <span className="font-bold">2.499€</span>
                    </div>
                    <p className="text-sm text-gray-600">8 días / 7 noches</p>
                  </div>
                </div>
                
                <TourPricing 
                  basePrice={currentPack.price} 
                  currency="EUR"
                />
                
                <div className="mt-6 space-y-4">
                  <AddToCartButton 
                    tourId="pack-promo"
                    tourName={`Pack ${currentPack.name}`}
                    price={currentPack.price}
                    onAddToCart={() => {
                      toast({
                        title: "Añadido al carrito",
                        description: `Pack ${currentPack.name} añadido correctamente`,
                      });
                    }}
                  />
                  
                  <Link to="/contacto" className="block w-full">
                    <Button variant="outline" className="w-full">
                      Solicitar información
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6">
                <h4 className="font-medium mb-2">Próximas salidas garantizadas:</h4>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-2 text-red-600" />
                    <span>15 de mayo de 2024</span>
                  </li>
                  <li className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-2 text-red-600" />
                    <span>12 de junio de 2024</span>
                  </li>
                  <li className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-2 text-red-600" />
                    <span>10 de julio de 2024</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <TourBookingForm 
                  tourId="pack-promo"
                  tourTitle={`Pack ${currentPack.name}`}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Ubicaciones que visitarás</h2>
        <div className="h-96 mb-8 rounded-xl overflow-hidden">
          <TourMap 
            locations={[
              { coordinates: [8.5417, 47.3769], title: "Zúrich" },
              { coordinates: [8.3093, 47.0502], title: "Lucerna" },
              { coordinates: [8.4249, 46.7707], title: "Monte Titlis" },
              { coordinates: [7.4474, 46.9480], title: "Berna" },
              { coordinates: [7.8632, 46.6863], title: "Interlaken" }
            ]} 
          />
        </div>
      </div>
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Tours relacionados</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/tours/zurich">
            <Card className="hover:border-red-600 border-2 transition-colors h-full">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src="/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png" 
                  alt="Tour de Zúrich" 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-1">Tour de Zúrich</h3>
                <p className="text-gray-600 text-sm">Descubre la vibrante y cosmopolita ciudad de Zúrich.</p>
                <p className="font-bold mt-2">Desde 89€</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/tours/alpes">
            <Card className="hover:border-red-600 border-2 transition-colors h-full">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src="/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png" 
                  alt="Alpes Suizos" 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-1">Alpes Suizos</h3>
                <p className="text-gray-600 text-sm">Una aventura por los majestuosos paisajes alpinos.</p>
                <p className="font-bold mt-2">Desde 149€</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/tours/appenzell">
            <Card className="hover:border-red-600 border-2 transition-colors h-full">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src="/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png" 
                  alt="Tour Appenzell" 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-1">Tour Appenzell</h3>
                <p className="text-gray-600 text-sm">Descubre las tradiciones y paisajes de esta región.</p>
                <p className="font-bold mt-2">Desde 119€</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PackTourPage;
