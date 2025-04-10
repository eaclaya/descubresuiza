
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Calendar, Camera, Check, CreditCard, Clock, MapPin } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";

const FotografiasPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Servicios Fotográficos | Descubre Suiza</title>
        <meta name="description" content="Captura los momentos más especiales de tu viaje a Suiza con nuestras sesiones fotográficas profesionales." />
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
                Servicio Premium
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Servicios Fotográficos en Suiza</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Captura los momentos más especiales de tu viaje con nuestras sesiones fotográficas profesionales en los escenarios más impresionantes de Suiza.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1548410828-94fa06ede73d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Sesión fotográfica en los Alpes Suizos" 
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3">Fotografías profesionales en los escenarios más bellos</h2>
                  <p className="text-gray-600">
                    Nuestro equipo de fotógrafos profesionales te acompañará para capturar los momentos más especiales de tu viaje en Suiza. Ya sea una sesión en los majestuosos Alpes, en los encantadores lagos o en las históricas ciudades suizas, nos encargamos de que tengas recuerdos inolvidables.
                  </p>
                </div>
                
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Clock className="h-5 w-5 text-red-600" />
                    <span className="text-sm">2-4 horas por sesión</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Camera className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Equipo profesional</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Desde 250 CHF</span>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                    <Link to="/contacto" className="w-full">Reservar sesión fotográfica</Link>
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
              <h2 className="text-3xl font-bold mb-4">Nuestros Paquetes Fotográficos</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Ofrecemos diferentes opciones para que elijas la que mejor se adapte a tus necesidades. Todos nuestros paquetes incluyen edición profesional y entrega digital de alta calidad.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Basic Package */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Paquete Básico</h3>
                    <div className="text-3xl font-bold mt-2">250 CHF</div>
                    <p className="text-gray-500 mt-1">2 horas de sesión</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">1 locación a elegir</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">30 fotografías editadas</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Entrega digital en 7 días</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Traslado desde tu hotel</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Reservar ahora</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Premium Package */}
              <Card className="border-2 border-red-600 relative hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 right-0 transform -translate-y-1/2 flex justify-center">
                  <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Más popular
                  </span>
                </div>
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Paquete Premium</h3>
                    <div className="text-3xl font-bold mt-2">450 CHF</div>
                    <p className="text-gray-500 mt-1">4 horas de sesión</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">2 locaciones a elegir</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">60 fotografías editadas</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Entrega digital en 5 días</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Traslado desde tu hotel</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">5 impresiones de alta calidad</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Reservar ahora</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Luxury Package */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Paquete Exclusivo</h3>
                    <div className="text-3xl font-bold mt-2">750 CHF</div>
                    <p className="text-gray-500 mt-1">Día completo</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Múltiples locaciones</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">100+ fotografías editadas</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Entrega digital en 3 días</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Transporte privado todo el día</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Álbum fotográfico impreso</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Video corto de highlights</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Reservar ahora</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Locations Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Locaciones Fotográficas</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Ofrecemos sesiones fotográficas en las locaciones más emblemáticas e impresionantes de Suiza. ¿Tienes una locación especial en mente? Podemos adaptarnos a tus preferencias.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="overflow-hidden rounded-xl shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Jungfrau, Alpes suizos" 
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="p-4 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span className="text-sm text-gray-600">Jungfrau, Alpes Suizos</span>
                  </div>
                  <h3 className="font-semibold">Majestuosos Alpes</h3>
                </div>
              </div>
              
              <div className="overflow-hidden rounded-xl shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1515488764276-beab7607c1e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Lago de Lucerna" 
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="p-4 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span className="text-sm text-gray-600">Lago de Lucerna</span>
                  </div>
                  <h3 className="font-semibold">Lagos Cristalinos</h3>
                </div>
              </div>
              
              <div className="overflow-hidden rounded-xl shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Casco antiguo de Zürich" 
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="p-4 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span className="text-sm text-gray-600">Casco antiguo, Zürich</span>
                  </div>
                  <h3 className="font-semibold">Ciudades Históricas</h3>
                </div>
              </div>
              
              <div className="overflow-hidden rounded-xl shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1585009467802-3c0371cbf0c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Glaciar Aletsch" 
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="p-4 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span className="text-sm text-gray-600">Glaciar Aletsch</span>
                  </div>
                  <h3 className="font-semibold">Glaciares y Montañas</h3>
                </div>
              </div>
              
              <div className="overflow-hidden rounded-xl shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1583729897447-bedca9453e1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Viñedos de Lavaux" 
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="p-4 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span className="text-sm text-gray-600">Lavaux</span>
                  </div>
                  <h3 className="font-semibold">Viñedos de Lavaux</h3>
                </div>
              </div>
              
              <div className="overflow-hidden rounded-xl shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1535231540604-72e8fbaf8cdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Castillo de Chillon" 
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="p-4 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span className="text-sm text-gray-600">Montreux</span>
                  </div>
                  <h3 className="font-semibold">Castillos Medievales</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Nuestro Proceso</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Trabajamos de manera profesional para garantizar que tu sesión fotográfica sea perfecta y sin complicaciones.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Calendar className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Reserva</h3>
                <p className="text-gray-600">
                  Contacta con nosotros para coordinar la fecha, hora y locación de tu sesión fotográfica. Confirmaremos disponibilidad y te guiaremos en todo el proceso.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Camera className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">2. Sesión</h3>
                <p className="text-gray-600">
                  El día de la sesión, nuestro fotógrafo te recogerá en tu hotel y te guiará durante toda la experiencia para capturar los mejores momentos en las locaciones elegidas.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Entrega</h3>
                <p className="text-gray-600">
                  Después de la sesión, nuestro equipo de edición profesional trabajará en tus fotografías y te las entregaremos en formato digital de alta resolución en el plazo acordado.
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
            <h2 className="text-3xl font-bold mb-6">¿Listo para capturar recuerdos inolvidables?</h2>
            <p className="mb-8 text-lg opacity-90">
              No dejes pasar la oportunidad de llevar a casa los mejores recuerdos de tu viaje a Suiza. Nuestros fotógrafos profesionales están listos para ayudarte a crear momentos memorables.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                <Link to="/contacto" className="w-full">Reservar sesión ahora</Link>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-red-700 text-lg py-6">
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
                Aquí respondemos algunas de las preguntas más comunes sobre nuestros servicios fotográficos.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Qué sucede si llueve el día de mi sesión?</h3>
                <p className="text-gray-600">
                  Si el clima no es favorable, podremos reprogramar la sesión sin costo adicional o adaptar la sesión a locaciones interiores interesantes según tu paquete.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿En qué idiomas ofrecen el servicio?</h3>
                <p className="text-gray-600">
                  Nuestros fotógrafos hablan español, inglés, francés, alemán e italiano, por lo que la comunicación no será un problema durante tu sesión.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Cuándo recibiré mis fotografías?</h3>
                <p className="text-gray-600">
                  Dependiendo del paquete elegido, las fotografías estarán listas entre 3 y 7 días después de la sesión. Se te enviarán a través de un enlace de descarga privado.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Puedo solicitar locaciones específicas?</h3>
                <p className="text-gray-600">
                  ¡Por supuesto! Si tienes un lugar específico en mente, háznoslo saber y evaluaremos si es posible incluirlo en tu sesión según el tiempo y la distancia.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Qué debo llevar a mi sesión fotográfica?</h3>
                <p className="text-gray-600">
                  Te recomendamos traer 2-3 cambios de ropa y accesorios que complementen tu estilo. El día antes de la sesión, te enviaremos recomendaciones específicas.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Puedo comprar fotos adicionales?</h3>
                <p className="text-gray-600">
                  Sí, si deseas fotos adicionales a las incluidas en tu paquete, puedes seleccionarlas y adquirirlas por un costo adicional después de recibir tu galería preliminar.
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

export default FotografiasPage;
