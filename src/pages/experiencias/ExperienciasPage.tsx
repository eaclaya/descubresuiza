import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SwissProgressBar from "@/components/SwissProgressBar";
import { Card, CardContent } from "@/components/ui/card";
import { Check, MapPin, Calendar, Users, BadgeHelp } from "lucide-react";

const ExperienciasPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Experiencias a Medida en Suiza | Descubre Suiza</title>
        <meta name="description" content="Crea tu experiencia suiza perfecta con nuestros servicios personalizados. Diseñamos viajes únicos adaptados a tus gustos y presupuesto." />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-red-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
                Servicio Exclusivo
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Experiencias Suizas a Medida</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Diseñamos experiencias únicas y personalizadas en Suiza, adaptadas a tus gustos, intereses y presupuesto.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1541848756-a69a49cf408e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Experiencias personalizadas en Suiza" 
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3">Crea tu aventura suiza perfecta</h2>
                  <p className="text-gray-600">
                    ¿Sueñas con esquiar en los Alpes, explorar ciudades históricas o relajarte en un lago cristalino? Cuéntanos tus deseos y nosotros nos encargamos de hacerlo realidad.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Itinerarios flexibles</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Users className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Grupos pequeños</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Destinos únicos</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <BadgeHelp className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Asistencia 24/7</span>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                    <Link to="/contacto" className="w-full">Diseña tu experiencia</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">¿Qué Incluyen Nuestras Experiencias?</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Nos encargamos de todos los detalles para que tú solo te preocupes de disfrutar.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Alojamiento */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Alojamiento Exclusivo</h3>
                    <p className="text-gray-600">
                      Hoteles boutique, chalets de montaña y apartamentos de lujo seleccionados cuidadosamente.
                    </p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Ubicaciones privilegiadas</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Servicios personalizados</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Desayuno incluido</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              {/* Actividades */}
              <Card className="border-2 border-red-600 relative hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 right-0 transform -translate-y-1/2 flex justify-center">
                  <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Más popular
                  </span>
                </div>
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Actividades Únicas</h3>
                    <p className="text-gray-600">
                      Desde esquí y senderismo hasta catas de vino y visitas culturales.
                    </p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Guías locales expertos</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Entradas y reservas incluidas</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Opciones para todas las edades</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              {/* Transporte */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Transporte Premium</h3>
                    <p className="text-gray-600">
                      Traslados privados, billetes de tren y alquiler de coches de alta gama.
                    </p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Traslados desde y hacia el aeropuerto</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Asistencia personalizada</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Flexibilidad total</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">¿Cómo Creamos Tu Experiencia?</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Un proceso sencillo y personalizado para diseñar el viaje de tus sueños.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Calendar className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Contacto Inicial</h3>
                <p className="text-gray-600">
                  Cuéntanos tus ideas, fechas, presupuesto y preferencias.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">2. Diseño Personalizado</h3>
                <p className="text-gray-600">
                  Te presentamos un itinerario detallado con opciones de alojamiento, actividades y transporte.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Confirmación y Disfrute</h3>
                <p className="text-gray-600">
                  Una vez aprobado el itinerario, nos encargamos de todas las reservas y detalles para que tú solo disfrutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Crea tu experiencia suiza a medida</h2>
            <p className="mb-8 text-lg opacity-90">
              ¿Listo para vivir un viaje inolvidable? Contacta con nosotros y empieza a diseñar tu aventura suiza perfecta.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                <Link to="/contacto" className="w-full">Diseñar mi experiencia</Link>
              </Button>
              <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 text-lg py-6">
                <Link to="/servicios" className="w-full">Ver todos los servicios</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Preguntas Frecuentes</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Respondemos a las preguntas más comunes sobre nuestros servicios de experiencias a medida.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Con cuánta anticipación debo reservar?</h3>
                <p className="text-gray-600">
                  Recomendamos reservar con al menos 2-3 meses de anticipación, especialmente si viajas en temporada alta.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Qué pasa si necesito cancelar o modificar mi experiencia?</h3>
                <p className="text-gray-600">
                  Ofrecemos políticas de cancelación flexibles. Contáctanos lo antes posible para gestionar cualquier cambio.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Puedo personalizar completamente mi experiencia?</h3>
                <p className="text-gray-600">
                  ¡Por supuesto! Nos adaptamos a tus gustos y necesidades para crear un viaje único.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Qué tipo de soporte ofrecen durante el viaje?</h3>
                <p className="text-gray-600">
                  Ofrecemos asistencia 24/7 para cualquier consulta o emergencia que pueda surgir durante tu viaje.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Incluyen seguro de viaje?</h3>
                <p className="text-gray-600">
                  No incluimos seguro de viaje, pero te recomendamos contratar uno para mayor tranquilidad.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Cómo puedo contactarles para empezar a planificar mi experiencia?</h3>
                <p className="text-gray-600">
                  Puedes contactarnos a través de nuestro formulario de contacto, por teléfono o por correo electrónico.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default ExperienciasPage;
