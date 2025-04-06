
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, Briefcase, Mountain, Globe, Shield, HeartHandshake, Package, Clock, CreditCard, MapPin, Camera, Car } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";

const Servicios = () => {
  const services = [
    {
      icon: <Mountain className="h-10 w-10" />,
      title: "Tour de Zúrich",
      description: "Descubre la vibrante ciudad de Zúrich con nuestros recorridos guiados. Conoce la historia y la cultura de la ciudad de la mano de nuestros expertos guías.",
      features: [
        "Recorrido por el casco antiguo",
        "Visita a la fábrica de chocolate Lindt",
        "Vistas panorámicas de la ciudad",
        "Cascadas del Rin"
      ]
    },
    {
      icon: <MapPin className="h-10 w-10" />,
      title: "Tour de los Alpes Suizos",
      description: "Explora la majestuosidad de los Alpes suizos y sumérgete en paisajes de ensueño. Te llevaremos a los lugares más emblemáticos de esta región.",
      features: [
        "Visitas a Grindelwald y Lauterbrunnen",
        "Experiencias en la naturaleza alpina",
        "Recorridos panorámicos",
        "Actividades de montaña"
      ]
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: "Tour de Appenzell",
      description: "Vive la auténtica Suiza rural en nuestro tour por Appenzell. Sumérgete en sus encantadores pueblos y descubre tradiciones centenarias.",
      features: [
        "Degustación de quesos locales",
        "Visita a fábricas de chocolate",
        "Cervezas artesanales",
        "Inmersión cultural suiza"
      ]
    },
    {
      icon: <Camera className="h-10 w-10" />,
      title: "Sesiones Fotográficas",
      description: "Captura los momentos más especiales de tu viaje con nuestras sesiones fotográficas profesionales, tanto en Zúrich como durante nuestros tours.",
      features: [
        "Fotógrafos profesionales",
        "Localizaciones icónicas",
        "Edición profesional incluida",
        "Entrega digital de alta calidad"
      ]
    },
    {
      icon: <Car className="h-10 w-10" />,
      title: "Servicios de Traslados",
      description: "Ofrecemos servicios de traslado cómodos y confiables con nuestra moderna flota de vehículos Mercedes Benz para una estancia perfecta.",
      features: [
        "Traslado al alojamiento",
        "Traslado al aeropuerto",
        "Traslado entre ciudades",
        "Servicio puntual y confortable"
      ]
    },
    {
      icon: <HeartHandshake className="h-10 w-10" />,
      title: "Tours Personalizados",
      description: "Diseñamos experiencias a medida según tus preferencias y necesidades específicas para crear un viaje verdaderamente único en Suiza.",
      features: [
        "Itinerarios personalizados",
        "Atención multilingüe",
        "Flexibilidad en duración y destinos",
        "Experiencias exclusivas"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Nuestros Servicios | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Conoce todos los servicios que ofrecemos en Descubre Suiza: tours de Zúrich, Alpes Suizos, Appenzell, sesiones fotográficas, traslados y experiencias personalizadas." 
        />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-red-600 mb-4">Nuestros Servicios</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                En Descubre Suiza nos enorgullece ofrecer una amplia variedad de experiencias diseñadas para que tu visita a Suiza sea inolvidable. Con más de 15 años de experiencia, nos enfocamos en crear recuerdos únicos a través de tours personalizados y servicios de calidad.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border border-gray-100 feature-card">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mr-4 text-red-600">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Solicitar información</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">¿Por qué elegir nuestros servicios?</h2>
                <p className="text-gray-600 mb-8">
                  En Descubre Suiza, nos enorgullece ofrecer más que simples tours; creamos experiencias memorables que conectan a nuestros clientes con la cultura, la naturaleza y la historia de Suiza. Con un 95% de satisfacción entre nuestros clientes, trabajamos día a día para superar las expectativas.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">15+ años de experiencia</h3>
                      <p className="text-sm text-gray-600">
                        Más de una década creando experiencias inolvidables.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Conocimiento local</h3>
                      <p className="text-sm text-gray-600">
                        Guías expertos con profundo conocimiento de Suiza.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                      <HeartHandshake className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Atención personalizada</h3>
                      <p className="text-sm text-gray-600">
                        Servicio adaptado a tus preferencias y necesidades.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Pago seguro</h3>
                      <p className="text-sm text-gray-600">
                        Transacciones seguras y política de cancelación flexible.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Paisaje suizo con montañas" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-1/2 rounded-lg overflow-hidden shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1508964942882-e2cd3dd94fbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                    alt="Experiencia en Suiza" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">¿Listo para vivir Suiza de una manera única?</h2>
              <p className="mb-8">
                Contacta con nosotros y empieza a planificar tu experiencia personalizada en Suiza. Nuestro equipo estará encantado de ayudarte a crear recuerdos inolvidables.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
                <Button className="bg-white text-red-600 hover:bg-gray-100">
                  <Link to="/contacto" className="w-full">Contactar ahora</Link>
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-red-700">
                  <Link to="/tours" className="w-full">Ver nuestros tours</Link>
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

export default Servicios;
