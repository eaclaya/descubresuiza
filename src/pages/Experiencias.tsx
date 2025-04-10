
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronRight, Mountain, Camera, Train, Utensils, Snowflake, Building, Users, Map, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SwissProgressBar from "@/components/SwissProgressBar";

const Experiencias = () => {
  const features = [{
    icon: <Mountain className="w-10 h-10" />,
    title: "Paisajes Alpinos",
    description: "Majestuosos Alpes suizos con picos nevados, glaciares impresionantes y vistas panorámicas que te dejarán sin aliento.",
    details: "Excursiones guiadas a más de 3.000 metros de altitud con equipo profesional y guías expertos.",
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/experiencias/paisajes"
  }, {
    icon: <Camera className="w-10 h-10" />,
    title: "Lagos Cristalinos",
    description: "Explora los lagos más hermosos de Europa, perfectos para fotografía, navegación y momentos de relajación absoluta.",
    details: "Paseos en barco tradicional, kayak y actividades acuáticas en entornos naturales protegidos.",
    image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/experiencias/lagos"
  }, {
    icon: <Train className="w-10 h-10" />,
    title: "Trenes Panorámicos",
    description: "Viaja en los famosos trenes suizos que recorren rutas espectaculares entre montañas, valles y cascadas.",
    details: "Experiencias en el Glacier Express, Bernina Express y GoldenPass con ventanas panorámicas y servicio premium.",
    image: "https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/experiencias/trenes"
  }, {
    icon: <Utensils className="w-10 h-10" />,
    title: "Gastronomía Local",
    description: "Deléitate con fondues, raclettes, chocolates artesanales y otros manjares de la exquisita cocina suiza.",
    details: "Degustaciones guiadas, clases de cocina y visitas a productores locales de queso y chocolate.",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/experiencias/gastronomia"
  }, {
    icon: <Snowflake className="w-10 h-10" />,
    title: "Deportes de Invierno",
    description: "Esquí, snowboard y trineos en algunas de las mejores estaciones de esquí del mundo con nieve garantizada.",
    details: "Acceso a más de 200 estaciones de esquí, incluyendo Zermatt, St. Moritz y Verbier con instructores españoles.",
    image: "https://images.unsplash.com/photo-1551867633-194f125bddfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/experiencias/invierno"
  }, {
    icon: <Building className="w-10 h-10" />,
    title: "Ciudades Históricas",
    description: "Visita ciudades como Zúrich, Ginebra, Berna y Lucerna con su rica historia, arquitectura y cultura.",
    details: "Tours guiados por cascos antiguos, museos de clase mundial y monumentos históricos únicos.",
    image: "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/experiencias/ciudades"
  }, {
    icon: <Users className="w-10 h-10" />,
    title: "Cultura y Tradiciones",
    description: "Descubre las fascinantes tradiciones suizas, desde la fabricación de relojes hasta festivales folclóricos.",
    details: "Participación en celebraciones locales, demostraciones artesanales y eventos culturales auténticos.",
    image: "https://images.unsplash.com/photo-1434620881077-5a6a4d715e4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/experiencias/cultura"
  }, {
    icon: <Map className="w-10 h-10" />,
    title: "Rutas de Senderismo",
    description: "Más de 65.000 km de senderos señalizados a través de paisajes impresionantes para todos los niveles.",
    details: "Rutas temáticas, excursiones guiadas y senderos alpinos con mapas detallados y aplicaciones de navegación.",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/tours/personalizado"
  }];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Experiencias en Suiza | Descubre Suiza</title>
        <meta name="description" content="Descubre experiencias inolvidables en Suiza: paisajes alpinos, lagos cristalinos, gastronomía local y mucho más. Tours guiados y actividades para todos los gustos." />
        <link rel="canonical" href="https://descubresuiza.com/experiencias" />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white py-[50px]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Experiencias Únicas
              </span>
              <h1 className="text-4xl font-bold text-red-600 mb-4">
                Experiencias Inolvidables en Suiza
              </h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Descubre lo mejor de Suiza con nuestras experiencias diseñadas para mostrarte la esencia de este país alpino, desde sus paisajes naturales hasta su rica cultura y tradiciones centenarias.
              </p>
              <div className="mt-8">
                <Button className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2">
                  <Link to="/tours" className="flex items-center gap-2">
                    Ver todos nuestros tours <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group feature-card"
                >
                  <Link to={feature.link} className="block h-48 overflow-hidden img-hover-zoom">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      title={`Experiencia en Suiza: ${feature.title}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4 text-red-600">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    <p className="text-sm text-gray-500 mb-6">{feature.details}</p>
                    {/* Aquí está el cambio: Colocar el Button dentro del componente Link */}
                    <Link 
                      to={feature.link} 
                      className="w-full"
                      title={`Descubre más sobre ${feature.title} en Suiza`}
                    >
                      <Button className="w-full bg-white text-red-600 border border-red-600 hover:bg-red-50 flex justify-between items-center">
                        <span>Ver más detalles</span> 
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 flex items-center gap-2">
                <Link to="/tours" className="flex items-center gap-2">
                  Ver todas las experiencias <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <div className="mt-20 text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Personaliza tu experiencia
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                Todas nuestras experiencias pueden adaptarse a tus preferencias y necesidades. Cuéntanos lo que te interesa y crearemos un itinerario perfecto para ti.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                <Link 
                  to="/tours/personalizado"
                  title="Diseña tu experiencia personalizada en Suiza"
                >
                  Crear mi experiencia personalizada
                </Link>
              </Button>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                  Experiencias exclusivas
                </span>
                <h2 className="text-3xl font-bold mb-6">Momentos que quedarán grabados para siempre</h2>
                <p className="text-gray-600 mb-6">
                  Nuestro equipo de expertos locales ha seleccionado las mejores experiencias en Suiza para que vivas momentos verdaderamente inolvidables. Nos esforzamos por ofrecer actividades auténticas que te conecten con la cultura, naturaleza y tradiciones suizas.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Actividades para todos</h3>
                    <p className="text-sm text-gray-600">
                      Experiencias adaptadas a todos los niveles, edades e intereses.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Guías expertos</h3>
                    <p className="text-sm text-gray-600">
                      Acompañamiento de profesionales que conocen cada rincón.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Grupos reducidos</h3>
                    <p className="text-sm text-gray-600">
                      Máximo 12 personas para una atención personalizada.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Momentos únicos</h3>
                    <p className="text-sm text-gray-600">
                      Actividades exclusivas fuera de las rutas turísticas habituales.
                    </p>
                  </div>
                </div>
                
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                  <Link 
                    to="/tours"
                    title="Explora todos nuestros tours disponibles en Suiza"
                  >
                    Ver nuestros tours
                  </Link>
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-lg overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1465919292275-c60ba49da6ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Experiencia en los Alpes Suizos" 
                      title="Descubre la majestuosidad de los Alpes Suizos con nuestras experiencias"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1531973486364-5fa64260d75b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Experiencia cultural en Suiza" 
                      title="Sumérgete en la cultura suiza con actividades auténticas"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-lg overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Lagos cristalinos en Suiza" 
                      title="Navega por los impresionantes lagos cristalinos de Suiza"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Senderismo en los Alpes Suizos" 
                      title="Rutas de senderismo para todas las edades y niveles"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Experiencias;
