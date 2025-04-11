
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Clock, 
  Coffee, 
  Building, 
  CreditCard, 
  Utensils, 
  Candy, 
  Mountain, 
  Droplets, 
  Trees, 
  Watch, 
  Car, 
  Rocket, 
  ChevronRight, 
  Mail
} from "lucide-react";

const ExperienciasEnSuiza = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Experiencias en Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre experiencias inolvidables en Suiza: tradiciones centenarias, gastronomía exquisita, paisajes impresionantes e innovación de clase mundial. Viaja con guías especializados." 
        />
        <meta 
          name="keywords" 
          content="experiencias suiza, cultura suiza, gastronomía suiza, paisajes suizos, innovación suiza, relojes suizos, chocolate suizo" 
        />
      </Helmet>
      
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Paisaje alpino de Suiza" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 h-full flex items-center relative z-20">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            >
              Experiencias en Suiza
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-white/90 mb-8 leading-relaxed"
            >
              Descubre un país donde la belleza natural se fusiona con la precisión y el refinamiento. 
              De los Alpes majestuosos a la exquisita gastronomía, Suiza te espera con experiencias 
              que transformarán tu manera de viajar.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link to="/contacto">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                  Diseña tu experiencia
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Un viaje a través de los sentidos</h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              En Descubre Suiza no ofrecemos simples tours; creamos momentos memorables que despiertan 
              todos tus sentidos. Te invitamos a explorar las múltiples facetas de este país 
              extraordinario, donde cada rincón cuenta una historia y cada experiencia merece ser vivida.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full">
                <Clock className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-sm font-medium">Tradición</span>
              </div>
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full">
                <Mountain className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-sm font-medium">Naturaleza</span>
              </div>
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full">
                <Utensils className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-sm font-medium">Gastronomía</span>
              </div>
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full">
                <Rocket className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-sm font-medium">Innovación</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Cultura y Tradiciones */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
              Herencia Histórica
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Cultura y Tradiciones</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Un viaje al corazón de las tradiciones suizas, donde el pasado y el presente 
              conviven en perfecta armonía.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Relojes Suizos */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Relojería suiza tradicional" 
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" 
                />
              </div>
              <div className="p-6">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <Watch className="h-5 w-5 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">La artesanía relojera</h3>
                <p className="text-gray-700 mb-4">
                  Descubre el arte y la precisión detrás de los legendarios relojes suizos. 
                  Visita talleres centenarios donde maestros relojeros mantienen viva una tradición reconocida mundialmente.
                </p>
                <Link to="/contacto" className="text-red-600 font-medium flex items-center hover:text-red-700">
                  Organiza tu visita a una manufactura <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
            
            {/* Cafés Históricos */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Café histórico suizo" 
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" 
                />
              </div>
              <div className="p-6">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <Coffee className="h-5 w-5 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Cafés con historia</h3>
                <p className="text-gray-700 mb-4">
                  Sumérgete en el ambiente de los cafés históricos donde intelectuales, 
                  artistas y revolucionarios modelaron el futuro. Espacios que conservan el encanto de otra época.
                </p>
                <Link to="/contacto" className="text-red-600 font-medium flex items-center hover:text-red-700">
                  Descubre la ruta del café <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
            
            {/* Museos y Patrimonio */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Museo suizo" 
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" 
                />
              </div>
              <div className="p-6">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <Building className="h-5 w-5 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Museos excepcionales</h3>
                <p className="text-gray-700 mb-4">
                  Explora museos de clase mundial que albergan desde arte contemporáneo hasta 
                  colecciones históricas únicas, narran la rica historia cultural de este pequeño pero influyente país.
                </p>
                <Link to="/contacto" className="text-red-600 font-medium flex items-center hover:text-red-700">
                  Planifica tu recorrido cultural <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Gastronomía */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Sabores Alpinos
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Gastronomía Excepcional</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                La gastronomía suiza es un reflejo de su diversidad cultural, influenciada por 
                las tradiciones culinarias de Francia, Alemania e Italia, pero con un carácter 
                distintivamente propio.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Candy className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Chocolate artesanal</h3>
                    <p className="text-gray-700">
                      Visita chocolaterías donde maestros chocolateros transforman el cacao en pequeñas 
                      obras de arte, siguiendo técnicas perfeccionadas durante generaciones.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Utensils className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Fondue y raclette</h3>
                    <p className="text-gray-700">
                      Experimenta estas tradiciones alpinas en auténticos chalets de montaña, 
                      donde el queso se convierte en el protagonista de una experiencia social única.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Coffee className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Cervezas artesanales</h3>
                    <p className="text-gray-700">
                      Descubre pequeñas cervecerías que están revolucionando la escena con ingredientes 
                      locales y técnicas innovadoras, manteniendo viva una tradición centenaria.
                    </p>
                  </div>
                </div>
              </div>
              
              <Link to="/contacto">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  Reserva una experiencia gastronómica
                </Button>
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-xl overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Gastronomía suiza" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Naturaleza y Paisajes */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
              Maravillas Naturales
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Naturaleza y Paisajes</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Descubre algunos de los paisajes más espectaculares de Europa, donde cada vista 
              parece salida de una postal perfecta.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 relative h-96 overflow-hidden rounded-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Alpes suizos" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <div className="flex items-center mb-2">
                    <Mountain className="h-5 w-5 text-white mr-2" />
                    <h3 className="text-xl font-bold text-white">Majestuosos Alpes</h3>
                  </div>
                  <p className="text-white/90">
                    Desde el Matterhorn hasta el Jungfrau, los Alpes suizos ofrecen algunas 
                    de las montañas más icónicas y accesibles del mundo.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative h-96 overflow-hidden rounded-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Lagos suizos" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <div className="flex items-center mb-2">
                    <Droplets className="h-5 w-5 text-white mr-2" />
                    <h3 className="text-xl font-bold text-white">Lagos Cristalinos</h3>
                  </div>
                  <p className="text-white/90">
                    Lagos de aguas turquesas rodeados de montañas que crean paisajes de 
                    belleza incomparable y tranquilidad absoluta.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative h-96 overflow-hidden rounded-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1472396961693-142e6e269027?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Bosques suizos" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <div className="flex items-center mb-2">
                    <Trees className="h-5 w-5 text-white mr-2" />
                    <h3 className="text-xl font-bold text-white">Bosques Encantados</h3>
                  </div>
                  <p className="text-white/90">
                    Explora senderos a través de bosques de pinos y abetos que parecen 
                    sacados de un cuento de hadas.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-2 relative h-96 overflow-hidden rounded-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Cascadas suizas" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <div className="flex items-center mb-2">
                    <Droplets className="h-5 w-5 text-white mr-2" />
                    <h3 className="text-xl font-bold text-white">Valle y Cascadas</h3>
                  </div>
                  <p className="text-white/90">
                    Valles verdes salpicados de cascadas y riachuelos que crean un paisaje 
                    idílico perfecto para desconectar del mundo.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/contacto">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">
                Organiza tu aventura en la naturaleza
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Innovación y Diseño */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 relative h-[500px] rounded-xl overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1611821639292-921362c3b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Innovación suiza" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Ingenio Suizo
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Innovación y Diseño</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Suiza no es solo naturaleza y tradición, es también sinónimo de innovación, 
                precisión y diseño de vanguardia en múltiples sectores.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Watch className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Ingeniería relojera</h3>
                    <p className="text-gray-700">
                      Conoce cómo la precisión suiza ha definido no solo la industria relojera, 
                      sino también un enfoque hacia la excelencia en todos los ámbitos.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Car className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Diseño automotriz</h3>
                    <p className="text-gray-700">
                      Desde conceptos futuristas hasta soluciones de movilidad sostenible, 
                      el diseño suizo marca tendencias en la industria automotriz.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Rocket className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Ciencia y tecnología</h3>
                    <p className="text-gray-700">
                      Visita centros de investigación e instituciones que lideran avances 
                      científicos y tecnológicos con impacto global.
                    </p>
                  </div>
                </div>
              </div>
              
              <Link to="/contacto">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  Descubre el genio suizo
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              Crea tu experiencia suiza a medida
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg mb-8"
            >
              Nuestro equipo de expertos locales puede diseñar una experiencia personalizada 
              basada en tus intereses, tiempo y presupuesto. Déjanos crear un itinerario que 
              destaque lo mejor que Suiza tiene para ofrecer.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link to="/contacto">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                  Contáctanos
                  <Mail className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/tours">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-red-700">
                  Explorar tours disponibles
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Testimonios Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
              Lo que dicen nuestros viajeros
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Experiencias inolvidables</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Descubre cómo hemos transformado viajes en recuerdos para toda la vida
              a través de las palabras de quienes han confiado en nosotros.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 p-6 rounded-xl"
            >
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Una experiencia extraordinaria. Nuestro guía nos mostró lugares que jamás habríamos 
                descubierto por nuestra cuenta. La combinación de paisajes, gastronomía y cultura hizo 
                de este viaje algo realmente especial."
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white text-lg font-bold">
                    M
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">María López</h4>
                  <p className="text-sm text-gray-500">Madrid, España</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gray-50 p-6 rounded-xl"
            >
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "La atención al detalle fue impresionante. Desde hoteles boutique con encanto hasta 
                restaurantes locales escondidos, cada parte del viaje estaba perfectamente planeada. 
                Una forma única de experimentar la auténtica Suiza."
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white text-lg font-bold">
                    C
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">Carlos Ramírez</h4>
                  <p className="text-sm text-gray-500">Ciudad de México</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gray-50 p-6 rounded-xl"
            >
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Viajamos con nuestra familia y Descubre Suiza creó un itinerario perfecto para todas las edades. 
                Los niños quedaron fascinados con las montañas y la visita a la fábrica de chocolate. 
                Una experiencia que todos recordaremos siempre."
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white text-lg font-bold">
                    A
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">Ana Torres</h4>
                  <p className="text-sm text-gray-500">Santiago, Chile</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default ExperienciasEnSuiza;
