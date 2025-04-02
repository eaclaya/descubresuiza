
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, Briefcase, Mountain, Globe, Shield, HeartHandshake, Package, Clock, CreditCard } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";

const Servicios = () => {
  const services = [
    {
      icon: <Mountain className="h-10 w-10" />,
      title: "Tours Privados",
      description: "Experiencias a medida con guías expertos para descubrir los tesoros más exclusivos de Suiza a tu ritmo.",
      features: [
        "Recogida y transporte privado",
        "Guía profesional en español",
        "Itinerarios personalizados",
        "Duración flexible"
      ]
    },
    {
      icon: <Briefcase className="h-10 w-10" />,
      title: "Viajes Corporativos",
      description: "Soluciones para empresas que buscan combinar negocios y experiencias únicas en un entorno inspirador.",
      features: [
        "Organización de reuniones",
        "Actividades de team building",
        "Transporte ejecutivo",
        "Alojamiento selecto"
      ]
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: "Paquetes Turísticos",
      description: "Tours diseñados para grupos, con las mejores combinaciones de destinos y actividades en Suiza.",
      features: [
        "Tours para grupos reducidos",
        "Visitas guiadas completas",
        "Entradas incluidas",
        "Comidas tradicionales"
      ]
    },
    {
      icon: <Shield className="h-10 w-10" />,
      title: "Asistencia de Viaje",
      description: "Apoyo completo durante tu estancia en Suiza, desde asesoramiento hasta solución de imprevistos.",
      features: [
        "Asistencia 24/7",
        "Soporte multilingüe",
        "Gestión de imprevistos",
        "Recomendaciones locales"
      ]
    },
    {
      icon: <HeartHandshake className="h-10 w-10" />,
      title: "Experiencias Especiales",
      description: "Momentos únicos e inolvidables diseñados para ocasiones especiales como aniversarios o pedidas de mano.",
      features: [
        "Localizaciones exclusivas",
        "Preparativos personalizados",
        "Fotografía profesional",
        "Detalles premium"
      ]
    },
    {
      icon: <Package className="h-10 w-10" />,
      title: "Packs Temáticos",
      description: "Programas especializados según tus intereses: gastronomía, aventura, historia, relojería y más.",
      features: [
        "Enfoque especializado",
        "Expertos temáticos",
        "Experiencias auténticas",
        "Actividades exclusivas"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Nuestros Servicios | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Conoce todos los servicios que ofrecemos en Descubre Suiza: tours privados, viajes corporativos, experiencias especiales y mucho más." 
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
                Descubre todos los servicios que ofrecemos para hacer de tu viaje a Suiza una experiencia inolvidable, desde tours privados hasta experiencias especiales.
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
                  En Descubre Suiza nos esforzamos por ofrecer experiencias auténticas y memorables, adaptadas a tus preferencias y necesidades. Nuestro equipo de expertos locales te garantiza una atención personalizada y un conocimiento profundo de cada rincón de Suiza.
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
