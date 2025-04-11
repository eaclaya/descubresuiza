
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building, ArrowRight, ChevronRight, Clock, History, Ticket } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import ExperienciasHeader from "@/components/experiencias/ExperienciasHeader";

export default function CiudadesHistoricas() {
  const cities = [
    {
      name: "Zúrich",
      description: "El centro financiero de Suiza con su casco antiguo perfectamente conservado, el lago y una vibrante escena cultural.",
      image: "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Berna",
      description: "La capital medieval con 6 km de arcadas cubiertas y una ciudad vieja declarada Patrimonio de la Humanidad por la UNESCO.",
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Lucerna",
      description: "Famosa por su puente de madera medieval, el Kapellbrücke, y su encantador casco antiguo junto al lago.",
      image: "https://images.unsplash.com/photo-1541332246502-2e99eaa96cc1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Ginebra",
      description: "Ciudad internacional sede de organizaciones como la ONU y la Cruz Roja, con su emblemático Jet d'Eau y vistas al Mont Blanc.",
      image: "https://images.unsplash.com/photo-1593604572577-1c6c44fa2f04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const highlights = [
    "Tours guiados por cascos antiguos medievales",
    "Visitas a museos de clase mundial con guías especializados",
    "Recorridos temáticos: arquitectura, historia, gastronomía",
    "Experiencias culturales: conciertos clásicos, festivales locales",
    "Visitas a monumentos históricos con acceso exclusivo",
    "Tours fotográficos de los rincones más pintorescos"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Ciudades Históricas | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora las ciudades históricas de Suiza: Zúrich, Berna, Lucerna, Ginebra y más. Tours guiados por cascos antiguos, monumentos históricos y museos de clase mundial." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/ciudades" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-20">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-16">
        <ExperienciasHeader 
          title="Ciudades Históricas" 
          description="Visita las fascinantes ciudades de Suiza con su rica historia, arquitectura única y vibrante cultura."
          image="https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Building className="h-12 w-12 text-white" />}
          hideBreadcrumbs={true}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Joyas Urbanas con Historia Milenaria</h2>
              <p className="text-gray-600">
                Las ciudades suizas son un fascinante contraste entre la preservación histórica y la modernidad cosmopolita. Cada una tiene su propio carácter único, con cascos antiguos medievales perfectamente conservados, museos de clase mundial y una rica vida cultural. Te invitamos a descubrir estas joyas urbanas donde el pasado y el presente conviven en armonía.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1542865916-c5e9064444d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Calle histórica en Berna" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Experiencias urbanas para todos los gustos</h3>
                <p className="text-gray-600 mb-6">
                  Nuestros recorridos por las ciudades suizas están diseñados para ofrecerte una visión profunda de su historia, cultura y vida cotidiana. Con guías expertos en español, descubrirás tanto los sitios emblemáticos como los rincones secretos que solo conocen los locales.
                </p>
                <ul className="space-y-3">
                  {highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start">
                      <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 mb-16">
              <h2 className="text-2xl font-bold mb-6 text-center">Ciudades Principales</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cities.map((city, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={city.image} 
                        alt={city.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{city.name}</h3>
                      <p className="text-sm text-gray-600">{city.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <History className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Historia y Patrimonio</h3>
                </div>
                <p className="text-gray-600">
                  Las ciudades suizas albergan un rico patrimonio histórico: castillos medievales, catedrales góticas, plazas del Renacimiento y barrios antiguos con edificios que datan de varios siglos atrás, todos perfectamente conservados.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Tradiciones Vivas</h3>
                </div>
                <p className="text-gray-600">
                  Suiza mantiene vivas sus tradiciones urbanas: mercados semanales, gremios centenarios, festivales estacionales y ceremonias históricas como el cambio de guardia o los relojes cucú gigantes que aún marcan el ritmo de la vida cotidiana.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Ticket className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Cultura y Arte</h3>
                </div>
                <p className="text-gray-600">
                  Las ciudades suizas son centros culturales con museos internacionales, galerías de arte, teatros históricos y salas de conciertos. Nuestros tours incluyen visitas guiadas a los mejores espacios culturales con acceso preferente.
                </p>
              </div>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Tipos de tours disponibles</h2>
              <div className="grid grid-cols-1 gap-4 mb-12">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Tours panorámicos</h3>
                  <p className="text-gray-600 mb-4">
                    Ideales para una primera visita, recorren los principales puntos de interés de la ciudad en medio día. Incluyen una combinación de recorrido a pie por el casco histórico y desplazamientos en transporte para cubrir mayor distancia.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/zurich">Más información</Link>
                    </Button>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Tours temáticos</h3>
                  <p className="text-gray-600 mb-4">
                    Enfocados en aspectos específicos como la arquitectura medieval, la historia bancaria, la ruta del chocolate o los relojes suizos. Profundizan en cada tema con visitas especializadas y acceso a lugares normalmente cerrados al público.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/personalizado">Más información</Link>
                    </Button>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Experiencias multi-ciudad</h3>
                  <p className="text-gray-600 mb-4">
                    Combinan la visita a varias ciudades suizas aprovechando la eficiente red de transporte público. Perfectas para quien quiere maximizar su tiempo conociendo lo mejor de cada ciudad en un solo viaje.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/pack">Más información</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">¿Quieres descubrir las ciudades suizas a tu ritmo?</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Podemos crear un itinerario personalizado que combine las ciudades históricas con otras experiencias suizas. Nuestros expertos locales te ayudarán a planificar la ruta perfecta según tus intereses.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Link to="/tours/personalizado" className="flex items-center gap-2">
                  Crear mi tour personalizado <ArrowRight className="h-4 w-4" />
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
      
      <Footer />
    </div>
  );
}
