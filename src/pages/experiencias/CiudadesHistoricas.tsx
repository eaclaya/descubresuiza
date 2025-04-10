
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building, ArrowRight, ChevronRight, Clock, Map } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import ExperienciasCTA from "@/components/experiencias/ExperienciasCTA";
import ExperienciasHeader from "@/components/experiencias/ExperienciasHeader";

export default function CiudadesHistoricas() {
  const cities = [
    {
      name: "Zúrich",
      description: "Centro financiero con un precioso casco antiguo medieval, museos de arte de primer nivel y animada vida urbana junto al río Limmat.",
      image: "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Ginebra",
      description: "Ciudad internacional con un lago espectacular, arquitectura elegante y sede de numerosas organizaciones globales.",
      image: "https://images.unsplash.com/photo-1549060654-8eb4d89186c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Berna",
      description: "Capital medieval con 6 km de arcadas comerciales, un centro histórico Patrimonio de la UNESCO y un encanto único.",
      image: "https://images.unsplash.com/photo-1594809512566-021e8369f53a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Lucerna",
      description: "Ciudad histórica junto al lago, con el famoso Puente de la Capilla, arquitectura medieval y vistas al Monte Pilatus.",
      image: "https://images.unsplash.com/photo-1549466785-f5c1864a57e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const highlights = [
    "Tours guiados por historiadores locales",
    "Visitas a edificios históricos con acceso privilegiado",
    "Degustaciones gastronómicas en restaurantes centenarios",
    "Experiencias culturales: museos, galerías y conciertos",
    "Recorridos temáticos: relojería, arquitectura, personajes históricos",
    "Paseos fotográficos por los rincones más pintorescos"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Ciudades Históricas | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora las ciudades históricas de Suiza: Zúrich, Ginebra, Berna y Lucerna. Descubre su rica arquitectura, museos de clase mundial y cascos antiguos medievales." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/ciudades" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        <ExperienciasHeader 
          title="Ciudades Históricas" 
          description="Visita ciudades como Zúrich, Ginebra, Berna y Lucerna con su rica historia, arquitectura y cultura."
          image="https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Building className="h-12 w-12 text-white" />}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Joyas Urbanas con Historia</h2>
              <p className="text-gray-600">
                Las ciudades suizas son ejemplos perfectos de cómo la historia, la cultura y la modernidad pueden convivir en armonía. Desde sus cascos antiguos medievales perfectamente conservados hasta sus museos de clase mundial, cada ciudad tiene su propio carácter y encanto único que merece ser descubierto.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1625482606982-d7bb90d2bf6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Casco antiguo de Berna" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Experiencias urbanas inolvidables</h3>
                <p className="text-gray-600 mb-6">
                  Nuestros tours urbanos combinan historia, cultura y gastronomía para ofrecerte una visión completa de estas fascinantes ciudades. Con guías locales expertos, descubrirás no solo los lugares más emblemáticos sino también rincones secretos y curiosidades que no encontrarás en las guías turísticas.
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
              <h2 className="text-2xl font-bold mb-6 text-center">Principales Ciudades</h2>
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Patrimonio Histórico</h3>
                </div>
                <p className="text-gray-600">
                  Las ciudades suizas conservan siglos de historia en sus calles, con edificios medievales, renacentistas y modernistas que cuentan la evolución del país. Muchas zonas están protegidas como Patrimonio de la Humanidad por la UNESCO.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Map className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Recorridos a Pie</h3>
                </div>
                <p className="text-gray-600">
                  La mayoría de los centros históricos son peatonales y se exploran mejor a pie. Nuestros recorridos guiados incluyen paradas en cafés históricos, tiendas tradicionales y miradores panorámicos para apreciar la ciudad desde diferentes perspectivas.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-2xl font-bold mb-6">Propuestas de Experiencias Urbanas</h2>
              <p className="text-gray-600 mb-8">
                Cada una de nuestras experiencias urbanas está diseñada para mostrarte lo mejor de las ciudades suizas, combinando los lugares más emblemáticos con experiencias auténticas locales.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <div className="h-40 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1587385789097-0197a7fbd179?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Tour histórico de Zúrich" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-2">Tour Histórico Zúrich</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Recorrido por el casco antiguo, iglesias medievales y el barrio financiero. Incluye degustación de chocolate.
                  </p>
                  <Button variant="outline" className="w-full text-red-600 border-red-600 hover:bg-red-50">
                    <Link to="/tours/zurich">Ver detalles</Link>
                  </Button>
                </div>
              </div>
              
              <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <div className="h-40 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1624999913798-8fa28e52518d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Berna medieval" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-2">Berna Medieval</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Visita a la Torre del Reloj, las fuentes históricas y el foso de osos. Incluye almuerzo en restaurante tradicional.
                  </p>
                  <Button variant="outline" className="w-full text-red-600 border-red-600 hover:bg-red-50">
                    <Link to="/tours/personalizado">Ver detalles</Link>
                  </Button>
                </div>
              </div>
              
              <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <div className="h-40 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1578344177921-c8012ab6091d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Lucerna y Monte Pilatus" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-2">Lucerna y Monte Pilatus</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Tour por la ciudad medieval y ascenso en funicular al Monte Pilatus para disfrutar de vistas panorámicas.
                  </p>
                  <Button variant="outline" className="w-full text-red-600 border-red-600 hover:bg-red-50">
                    <Link to="/tours/personalizado">Ver detalles</Link>
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">¿Quieres conocer las ciudades suizas con un guía local?</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Podemos diseñar un tour urbano a medida que se adapte a tus intereses específicos, ya sea arte, arquitectura, historia o gastronomía. Nuestros guías expertos te mostrarán cada ciudad desde una perspectiva única.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Link to="/tours/personalizado" className="flex items-center gap-2">
                  Diseñar mi tour urbano <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesCTA />
          </div>
        </section>
      </main>
      
      <ExperienciasCTA experienceTitle="ciudades históricas" />
      
      <Footer />
    </div>
  );
}
