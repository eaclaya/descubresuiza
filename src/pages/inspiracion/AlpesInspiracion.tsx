
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mountain, ArrowRight, ChevronRight, CloudSnow, Sun } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import InspiracionCTA from "@/components/inspiracion/InspiracionCTA";
import InspiracionHeader from "@/components/inspiracion/InspiracionHeader";

export default function AlpesInspiracion() {
  const highlights = [
    {
      title: "Zermatt y el Matterhorn",
      description: "Contempla la montaña más fotografiada de Suiza y explora esta exclusiva villa alpina libre de coches.",
      image: "https://images.unsplash.com/photo-1565108880991-e2d5f3a2a7a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Jungfraujoch",
      description: "Visita el 'Techo de Europa' y su observatorio a más de 3.400 metros con vistas panorámicas impresionantes.",
      image: "https://images.unsplash.com/photo-1528140359459-3331965652c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Glaciar Aletsch",
      description: "El glaciar más grande de los Alpes, un gigante de hielo de 23 km declarado Patrimonio de la Humanidad.",
      image: "https://images.unsplash.com/photo-1563339007-6914941198b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Lauterbrunnen",
      description: "Un valle glacial con 72 cascadas que inspiró a Tolkien para crear Rivendell en El Señor de los Anillos.",
      image: "https://images.unsplash.com/photo-1569861623089-fdf4cd7a0506?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const activities = [
    "Senderismo por rutas panorámicas de diferentes niveles de dificultad",
    "Esquí y snowboard en las mejores estaciones alpinas del mundo",
    "Paseos en teleférico a miradores panorámicos espectaculares",
    "Excursiones fotográficas con los picos nevados como protagonistas",
    "Visitas a pueblos tradicionales alpinos con arquitectura típica",
    "Aventuras en la naturaleza: vía ferrata, parapente y barranquismo"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Maravillas Alpinas | Inspiración de Viaje | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora los majestuosos Alpes suizos, con sus picos nevados, glaciares y valles idílicos. Guía completa para descubrir las montañas más espectaculares de Europa." 
        />
        <link rel="canonical" href="https://descubresuiza.com/inspiracion/alpes" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        <InspiracionHeader 
          title="Maravillas Alpinas" 
          description="Un viaje por los majestuosos Alpes suizos, hogar de algunos de los paisajes montañosos más impresionantes del mundo."
          image="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Mountain className="h-12 w-12 text-white" />}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold mb-6">La espina dorsal de Suiza</h2>
              <p className="text-gray-600 mb-6">
                Los Alpes suizos representan mucho más que simples montañas; son el alma y la identidad misma de este pequeño país europeo. Con sus majestuosos picos nevados que se elevan hacia el cielo, glaciares milenarios que esculpen el paisaje y valles verdes de postal, constituyen uno de los entornos naturales más impresionantes del planeta.
              </p>
              <p className="text-gray-600">
                Durante siglos, estas montañas han moldeado no solo la geografía, sino también la cultura, las tradiciones y el carácter del pueblo suizo, creando un vínculo inseparable entre la naturaleza y sus habitantes que se puede sentir en cada rincón del país.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1531210483974-4f8c1f33fd35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Excursión en los Alpes suizos" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Experiencias alpinas inolvidables</h3>
                <p className="text-gray-600 mb-6">
                  Los Alpes suizos ofrecen infinitas posibilidades para disfrutar de la naturaleza en cualquier época del año. Ya sea que busques adrenalina en deportes extremos, momentos de contemplación ante paisajes sublimes o experiencias culturales auténticas en pueblos de montaña, estas majestuosas cumbres tienen algo que ofrecer a cada viajero.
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
              <h2 className="text-2xl font-bold mb-6 text-center">Destinos alpinos imprescindibles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {highlights.map((place, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={place.image} 
                        alt={place.title} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{place.title}</h3>
                      <p className="text-sm text-gray-600">{place.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-600">
                    <CloudSnow className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Temporada invernal</h3>
                </div>
                <p className="text-gray-600">
                  De diciembre a abril, los Alpes se transforman en un paraíso blanco para los amantes de deportes de invierno. Las estaciones de esquí suizas son reconocidas mundialmente por sus excelentes infraestructuras, pistas perfectamente preparadas y paisajes de ensueño. Zermatt, Verbier, St. Moritz y Davos-Klosters son solo algunas de las opciones premium para deslizarse sobre la nieve.
                </p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3 text-green-600">
                    <Sun className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Temporada estival</h3>
                </div>
                <p className="text-gray-600">
                  Durante los meses de mayo a octubre, los Alpes revelan su exuberante belleza verde. Es la época ideal para recorrer los más de 65.000 km de senderos señalizados, explorar lagos alpinos de aguas cristalinas y disfrutar de las terrazas panorámicas. El contraste entre los prados floridos, los bosques verdosos y las cumbres aún nevadas crea paisajes de una belleza indescriptible.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-xl mb-16">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-4">Curiosidades de los Alpes suizos</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">82 picos de +4000m</h4>
                    <p className="text-sm">Suiza alberga 48 de los 82 "cuatromiles" de los Alpes, incluyendo muchos accesibles mediante teleféricos.</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">Túneles alpinos</h4>
                    <p className="text-sm">El túnel ferroviario de San Gotardo es el más largo y profundo del mundo, con 57 km atravesando los Alpes.</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">Fauna alpina</h4>
                    <p className="text-sm">Es posible observar marmotas, íbices y águilas reales durante las excursiones por senderos alpinos.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl font-bold mb-4">Consejos para visitar los Alpes</h3>
              <ul className="text-left space-y-4 mb-8">
                <li className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                  <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Revisa siempre las previsiones meteorológicas antes de salir; en la montaña el clima puede cambiar rápidamente.</span>
                </li>
                <li className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                  <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Lleva ropa adecuada por capas, incluso en verano puede hacer frío en las cumbres más altas.</span>
                </li>
                <li className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                  <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Considera adquirir un Swiss Travel Pass si planeas visitar varias regiones alpinas, incluye teleféricos y trenes panorámicos.</span>
                </li>
                <li className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                  <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Respeta siempre el entorno natural y sigue las indicaciones de los senderos marcados.</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Explora los Alpes con guías locales expertos</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Descubre los secretos mejor guardados de los Alpes suizos con nuestros guías profesionales. Te llevaremos a lugares impresionantes fuera de las rutas turísticas habituales y te contaremos historias fascinantes sobre estas montañas legendarias.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Link to="/tours/alpes" className="flex items-center gap-2">
                    Tour por los Alpes <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button className="bg-white text-red-600 border border-red-600 hover:bg-red-50">
                  <Link to="/tours/personalizado" className="flex items-center gap-2">
                    Diseñar mi aventura alpina <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <InspiracionCTA destination="los Alpes" />
      
      <Footer />
    </div>
  );
}
