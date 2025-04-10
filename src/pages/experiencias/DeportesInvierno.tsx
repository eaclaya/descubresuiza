
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Snowflake, ArrowRight, ChevronRight, Calendar, Users } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import ExperienciasCTA from "@/components/experiencias/ExperienciasCTA";
import ExperienciasHeader from "@/components/experiencias/ExperienciasHeader";

export default function DeportesInvierno() {
  const locations = [
    {
      name: "Zermatt",
      description: "Esquí a los pies del Matterhorn con más de 360km de pistas y condiciones perfectas durante casi todo el año.",
      image: "https://images.unsplash.com/photo-1520889905494-a7e68a373aff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "St. Moritz",
      description: "Estación de esquí de lujo, hogar de los Juegos Olímpicos de Invierno en dos ocasiones, con pistas para todos los niveles.",
      image: "https://images.unsplash.com/photo-1612869545234-db1c2c8768dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Verbier",
      description: "Paraíso para el freeski y snowboard fuera de pista, con una animada vida nocturna y restaurantes de montaña excepcionales.",
      image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Grindelwald",
      description: "Increíbles vistas al Eiger, perfecto para familias con amplias pistas azules y excelentes escuelas de esquí.",
      image: "https://images.unsplash.com/photo-1605647533135-07a78a80f953?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const activities = [
    "Esquí alpino en las mejores pistas del mundo",
    "Snowboard en parks diseñados por profesionales",
    "Esquí fuera de pista con guías de alta montaña",
    "Trineos tirados por perros a través de bosques nevados",
    "Raquetas de nieve por valles vírgenes",
    "Heliesquí en glaciares remotos"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Deportes de Invierno | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Disfruta de los mejores deportes de invierno en Suiza: esquí, snowboard y trineos en estaciones de primer nivel mundial con nieve garantizada y monitores españoles." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/invierno" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        <ExperienciasHeader 
          title="Deportes de Invierno" 
          description="Esquí, snowboard y trineos en algunas de las mejores estaciones del mundo con nieve garantizada y monitores españoles."
          image="https://images.unsplash.com/photo-1551867633-194f125bddfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Snowflake className="h-12 w-12 text-white" />}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">El Paraíso de los Deportes de Invierno</h2>
              <p className="text-gray-600">
                Suiza es sinónimo de excelencia en deportes invernales. Con más de 200 estaciones de esquí, infraestructuras de primera clase y un entorno natural privilegiado, ofrece algunas de las mejores experiencias sobre nieve del mundo. Desde pistas perfectamente preparadas hasta aventuras fuera de pista, aquí encontrarás tu paraíso invernal.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1605540305913-7b98429d9bdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Esquiador en los Alpes suizos" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Actividades invernales para todos los gustos</h3>
                <p className="text-gray-600 mb-6">
                  Ya seas un experto buscando descensos técnicos o un principiante dando tus primeros pasos sobre la nieve, Suiza ofrece experiencias adaptadas a todos los niveles. Nuestros programas incluyen instrucción en español y equipamiento de primera calidad.
                </p>
                <ul className="space-y-3">
                  {activities.map((activity, index) => (
                    <li key={index} className="flex items-start">
                      <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 mb-16">
              <h2 className="text-2xl font-bold mb-6 text-center">Destinos Alpinos Imprescindibles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {locations.map((location, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={location.image} 
                        alt={location.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{location.name}</h3>
                      <p className="text-sm text-gray-600">{location.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-600">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Temporada de Esquí</h3>
                </div>
                <p className="text-gray-600">
                  La temporada principal va de diciembre a abril, aunque en los glaciares como Zermatt se puede esquiar prácticamente todo el año. Las mejores condiciones suelen encontrarse entre enero y marzo, con nieve polvo garantizada.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-600">
                    <Users className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Servicio Personalizado</h3>
                </div>
                <p className="text-gray-600">
                  Ofrecemos monitores en español, alquiler de equipamiento premium y traslados a las pistas desde tu alojamiento. Nos encargamos de reservar tus forfaits, clases y todo lo necesario para que solo te preocupes de disfrutar.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Opciones para cada nivel</h2>
              <div className="grid grid-cols-1 gap-4 mb-12">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Paquetes Principiantes</h3>
                  <p className="text-gray-600 mb-4">
                    Incluyen clases grupales o privadas, alquiler de equipamiento completo y forfait en zonas especiales para aprender. Nuestros monitores te guiarán desde los primeros pasos hasta tus primeros descensos con confianza.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/alpes">Más información</Link>
                    </Button>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Paquetes Intermedios</h3>
                  <p className="text-gray-600 mb-4">
                    Diseñados para quienes ya dominan las técnicas básicas y quieren perfeccionarse. Acceso a todas las pistas de dificultad media, sesiones técnicas y recomendaciones personalizadas para mejorar tu estilo.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/alpes">Más información</Link>
                    </Button>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Paquetes Avanzados</h3>
                  <p className="text-gray-600 mb-4">
                    Para esquiadores y snowboarders experimentados. Incluyen acceso a pistas negras, fuera de pista con guías de alta montaña, heliesquí opcional y aventuras en terrenos exigentes con la máxima seguridad.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/alpes">Más información</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">¿Listo para deslizarte por los mejores Alpes?</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Contáctanos para diseñar tu experiencia invernal perfecta. Nos adaptamos a tus fechas, nivel y preferencias para ofrecerte unas vacaciones de nieve inolvidables con la mejor relación calidad-precio.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Link to="/tours/personalizado" className="flex items-center gap-2">
                  Planificar mi aventura de invierno <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesCTA />
          </div>
        </section>
      </main>
      
      <ExperienciasCTA experienceTitle="deportes de invierno" />
      
      <Footer />
    </div>
  );
}
