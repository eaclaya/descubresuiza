
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import {
  Settings,
  Clock,
  Users,
  Star,
  Check,
  MapPin,
  CalendarClock,
  Compass,
  Heart,
  Map
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const TourPersonalizado = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Tour Personalizado en Suiza | A Tu Medida | Descubre Suiza</title>
        <meta
          name="description"
          content="Diseña tu propio tour en Suiza con expertos locales. Tours completamente personalizados según tus intereses, tiempo y presupuesto. Experiencia exclusiva y a medida."
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/personalizado" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour Personalizado en Suiza | A Tu Medida | Descubre Suiza" />
        <meta property="og:description" content="Diseña tu propio tour en Suiza con expertos locales. Tours completamente personalizados según tus intereses, tiempo y presupuesto." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/personalizado" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/a54bde6b-7354-4aa3-aab0-2da71df82eda.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour Personalizado en Suiza | A Tu Medida | Descubre Suiza" />
        <meta name="twitter:description" content="Diseña tu propio tour en Suiza con expertos locales. Tours completamente personalizados según tus intereses, tiempo y presupuesto." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/a54bde6b-7354-4aa3-aab0-2da71df82eda.png" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/personalizado" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/personalizado" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/personalizado" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/personalizado" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        <section className="bg-gradient-to-b from-white to-blue-50 pt-32 pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-center items-center text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Experiencia Exclusiva
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Tour Personalizado en Suiza
              </h1>
              <p className="text-lg md:text-xl text-gray-700 max-w-3xl mb-8">
                Diseñamos itinerarios completamente adaptados a tus intereses, tiempo y presupuesto.
                Tu experiencia en Suiza, exactamente como la imaginas.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Clock className="h-4 w-4 text-red-500" />
                  <span>Duración flexible</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Users className="h-4 w-4 text-red-500" />
                  <span>Grupos personalizados</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Settings className="h-4 w-4 text-red-500" />
                  <span>Totalmente configurable</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Star className="h-4 w-4 text-red-500" />
                  <span>5.0/5 (124 reseñas)</span>
                </div>
              </div>
              
              <div className="w-full max-w-4xl">
                <img
                  src="/lovable-uploads/a54bde6b-7354-4aa3-aab0-2da71df82eda.png"
                  alt="Tour personalizado en Suiza con vistas panorámicas"
                  title="Diseña tu propia aventura en Suiza"
                  className="w-full h-auto rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                ¿Por qué elegir un tour personalizado?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Nuestro servicio de tour personalizado te ofrece la libertad absoluta para descubrir Suiza
                a tu manera, con el apoyo de guías locales expertos que harán que cada momento sea especial.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Clock className="h-8 w-8" />,
                  title: "A tu ritmo",
                  description: "Decide cuánto tiempo quieres dedicar a cada lugar. Sin prisas ni horarios impuestos."
                },
                {
                  icon: <Heart className="h-8 w-8" />,
                  title: "Según tus intereses",
                  description: "Naturaleza, gastronomía, historia, fotografía o compras. Tú decides qué es importante para ti."
                },
                {
                  icon: <Users className="h-8 w-8" />,
                  title: "Para tu grupo",
                  description: "Viajes en familia, con amigos, en pareja o solo. Adaptamos el tour a la dinámica del grupo."
                },
                {
                  icon: <MapPin className="h-8 w-8" />,
                  title: "Destinos a elección",
                  description: "Las ciudades y lugares más conocidos o rincones secretos fuera de las rutas turísticas."
                },
                {
                  icon: <CalendarClock className="h-8 w-8" />,
                  title: "Fechas flexibles",
                  description: "En cualquier época del año, incluso con poca anticipación si hay disponibilidad."
                },
                {
                  icon: <Compass className="h-8 w-8" />,
                  title: "Experiencias únicas",
                  description: "Actividades especiales que no encontrarás en tours convencionales."
                }
              ].map((feature, index) => (
                <Card key={index} className="border-none shadow-md hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="rounded-full bg-red-100 p-3 w-14 h-14 mb-4 flex items-center justify-center text-red-600">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                  Proceso Sencillo
                </span>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  ¿Cómo funciona?
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      number: "01",
                      title: "Cuéntanos tus ideas",
                      description: "Comparte con nosotros tus intereses, el tiempo que dispones, las fechas de tu viaje y cualquier preferencia especial."
                    },
                    {
                      number: "02",
                      title: "Recibe una propuesta personalizada",
                      description: "Nuestro equipo diseñará un itinerario a medida con opciones relevantes para ti y un presupuesto detallado."
                    },
                    {
                      number: "03",
                      title: "Ajustamos los detalles",
                      description: "Revisamos juntos la propuesta y hacemos todos los cambios necesarios hasta que sea exactamente lo que buscas."
                    },
                    {
                      number: "04",
                      title: "¡Disfruta tu experiencia!",
                      description: "Vive Suiza de una forma única con el respaldo de nuestros guías locales expertos en todo momento."
                    }
                  ].map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="text-3xl font-bold text-red-600 w-12 flex-shrink-0">
                        {step.number}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                    <Link to="/contacto" className="flex items-center">
                      Solicitar tour personalizado
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img 
                    src="https://images.unsplash.com/photo-1515488764276-beab7607c1d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Grupo familiar en un tour personalizado en los Alpes Suizos" 
                    title="Disfruta de momentos familiares inolvidables en Suiza"
                    className="rounded-lg shadow-md h-40 w-full object-cover sm:h-48 lg:h-64"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Vista panorámica de un lago suizo durante un tour a medida" 
                    title="Descubre los paisajes más impresionantes con nuestros tours personalizados"
                    className="rounded-lg shadow-md h-48 w-full object-cover lg:h-60"
                  />
                </div>
                <div className="space-y-4 mt-6">
                  <img 
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Montañas majestuosas durante un tour personalizado en Suiza" 
                    title="Tours exclusivos por los Alpes Suizos"
                    className="rounded-lg shadow-md h-48 w-full object-cover lg:h-60"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1516550893923-42d28e5677af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Experiencia gastronómica personalizada en un tour privado" 
                    title="Experiencias gastronómicas únicas en Suiza"
                    className="rounded-lg shadow-md h-40 w-full object-cover sm:h-48 lg:h-64"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                ¿Qué puedes incluir en tu tour personalizado?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Las posibilidades son infinitas. Estos son solo algunos ejemplos de lo que podemos incluir en tu experiencia.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Ciudades históricas",
                  description: "Zürich, Berna, Lucerna, Ginebra y más, con visitas guiadas a medida.",
                  image: "https://images.unsplash.com/photo-1515488764276-beab7607c1d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Alpes suizos",
                  description: "Jungfraujoch, Zermatt, Interlaken y otros destinos alpinos impresionantes.",
                  image: "https://images.unsplash.com/photo-1452440635861-98ba9abd1a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Experiencias gastronómicas",
                  description: "Degustaciones de chocolates, quesos, vinos y platos tradicionales suizos.",
                  image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Actividades de aventura",
                  description: "Senderismo, esquí, parapente, rafting y más experiencias emocionantes.",
                  image: "https://images.unsplash.com/photo-1527234534933-54912a56daec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Cultura y tradiciones",
                  description: "Festivales locales, museos, talleres artesanales y experiencias culturales auténticas.",
                  image: "https://images.unsplash.com/photo-1434620881077-5a6a4d715e4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Tesoros escondidos",
                  description: "Pueblos pintorescos, miradores secretos y rutas poco conocidas pero espectaculares.",
                  image: "https://images.unsplash.com/photo-1508487459906-40b56c2a8a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Trenes panorámicos",
                  description: "Glacier Express, Bernina Express y otras rutas ferroviarias con vistas impresionantes.",
                  image: "https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Lagos suizos",
                  description: "Paseos en barco, actividades acuáticas y visitas a pueblos lacustres.",
                  image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Fotografía especializada",
                  description: "Tours diseñados para capturar las mejores imágenes con consejos profesionales.",
                  image: "https://images.unsplash.com/photo-1455894127589-22f75500213a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -5 }}
                  className="relative rounded-xl overflow-hidden shadow-md group h-64"
                >
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    title={`Tour personalizado: ${item.title}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-white/90 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                ¿Tienes una idea específica que no ves aquí? ¡No hay problema! Podemos incorporar
                prácticamente cualquier experiencia que desees en tu tour personalizado.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Link to="/contacto">Comienza a planificar</Link>
              </Button>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Frecuentemente elegido por
                </h2>
                <p className="text-gray-600">
                  Nuestros tours personalizados son populares entre diversos tipos de viajeros
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-start">
                    <Check className="text-green-500 mr-2 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Familias</h3>
                      <p className="text-sm text-gray-600">
                        Actividades adaptadas para todas las edades y ritmo adecuado para viajar con niños.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-start">
                    <Check className="text-green-500 mr-2 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Grupos de amigos</h3>
                      <p className="text-sm text-gray-600">
                        Experiencias compartidas diseñadas según los intereses comunes del grupo.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-start">
                    <Check className="text-green-500 mr-2 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Viajeros con intereses específicos</h3>
                      <p className="text-sm text-gray-600">
                        Tours temáticos de fotografía, gastronomía, historia, arquitectura o naturaleza.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-start">
                    <Check className="text-green-500 mr-2 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Parejas</h3>
                      <p className="text-sm text-gray-600">
                        Momentos románticos y experiencias íntimas en los lugares más espectaculares.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-start">
                    <Check className="text-green-500 mr-2 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Eventos especiales</h3>
                      <p className="text-sm text-gray-600">
                        Celebraciones de aniversarios, pedidas de mano y otras ocasiones importantes.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-start">
                    <Check className="text-green-500 mr-2 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Viajeros de negocios</h3>
                      <p className="text-sm text-gray-600">
                        Extensiones de viajes corporativos para aprovechar al máximo su estancia en Suiza.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 text-center">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Link to="/contacto" className="flex items-center">
                    <Map className="mr-2" />
                    Diseñar mi tour
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default TourPersonalizado;
