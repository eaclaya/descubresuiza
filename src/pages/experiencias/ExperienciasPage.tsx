import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SwissMap, SwissTrain, SwissAlps, SwissChocolate, SwissCheese, SwissWatch, SwissFlag } from "@/components/icons";
import SwissProgressBar from "@/components/SwissProgressBar";

const ExperienciasPage: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>Experiencias Suizas a Medida | Descubre Suiza</title>
        <meta name="description" content="Crea tu experiencia suiza perfecta con tours personalizados, actividades exclusivas y momentos inolvidables. ¡Planifica tu aventura ahora!" />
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
                Experiencias Únicas
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Crea tu experiencia suiza a medida</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Diseña el viaje de tus sueños con nuestras opciones personalizadas. Desde recorridos panorámicos hasta aventuras culinarias, ¡todo es posible!
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1541855798-ca98d0484ee7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80" 
                  alt="Experiencias personalizadas en Suiza" 
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3">Diseña tu aventura perfecta</h2>
                  <p className="text-gray-600">
                    ¿Sueñas con esquiar en los Alpes, degustar chocolates gourmet o explorar ciudades históricas? Nosotros lo hacemos realidad.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <SwissMap className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Tours a medida</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <SwissTrain className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Transporte privado</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <SwissAlps className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Guías locales</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <SwissChocolate className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Gastronomía</span>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                    <Link to="/contacto" className="w-full">Comienza a planificar</Link>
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
              <h2 className="text-3xl font-bold mb-4">Nuestras Experiencias Destacadas</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Descubre algunas de las experiencias más populares que ofrecemos. ¡Inspírate y crea la tuya!
              </p>
            </div>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Swiss Alps Adventure */}
              <motion.div variants={itemVariants}>
                <Card className="border border-gray-200 hover:shadow-md transition-all">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <SwissAlps className="h-12 w-12 text-red-600" />
                    </div>
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold mb-2">Aventura en los Alpes Suizos</h3>
                      <p className="text-gray-600">
                        Senderismo, esquí y vistas panorámicas en el corazón de Suiza.
                      </p>
                    </div>
                    
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Guías expertos de montaña</span>
                      </li>
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Equipo de alta calidad</span>
                      </li>
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Traslados incluidos</span>
                      </li>
                    </ul>
                    
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                      <Link to="/contacto" className="w-full">Personalizar</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
              
              {/* Culinary Tour */}
              <motion.div variants={itemVariants}>
                <Card className="border-2 border-red-600 relative hover:shadow-md transition-all">
                  <div className="absolute top-0 left-0 right-0 transform -translate-y-1/2 flex justify-center">
                    <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Más popular
                    </span>
                  </div>
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <SwissChocolate className="h-12 w-12 text-red-600" />
                    </div>
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold mb-2">Tour Culinario Suizo</h3>
                      <p className="text-gray-600">
                        Degusta chocolates, quesos y vinos en un recorrido inolvidable.
                      </p>
                    </div>
                    
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Catas exclusivas</span>
                      </li>
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Chefs locales</span>
                      </li>
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Maridajes perfectos</span>
                      </li>
                    </ul>
                    
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                      <Link to="/contacto" className="w-full">Personalizar</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
              
              {/* City Exploration */}
              <motion.div variants={itemVariants}>
                <Card className="border border-gray-200 hover:shadow-md transition-all">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <SwissMap className="h-12 w-12 text-red-600" />
                    </div>
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold mb-2">Exploración Urbana</h3>
                      <p className="text-gray-600">
                        Descubre la historia y cultura de las ciudades suizas más emblemáticas.
                      </p>
                    </div>
                    
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Guías bilingües</span>
                      </li>
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Entradas incluidas</span>
                      </li>
                      <li className="flex items-start">
                        <SwissFlag className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">Transporte cómodo</span>
                      </li>
                    </ul>
                    
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                      <Link to="/contacto" className="w-full">Personalizar</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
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
                  <SwissMap className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Cuéntanos tus sueños</h3>
                <p className="text-gray-600">
                  ¿Qué te gustaría ver, hacer y sentir en Suiza? ¡Comparte tus ideas con nosotros!
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <SwissTrain className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">2. Diseñamos tu ruta</h3>
                <p className="text-gray-600">
                  Nuestros expertos crearán un itinerario a medida, optimizando cada detalle.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <SwissAlps className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Vive la magia</h3>
                <p className="text-gray-600">
                  ¡Relájate y disfruta! Nosotros nos encargamos de todo para que tu viaje sea inolvidable.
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
            <h2 className="text-3xl font-bold mb-6">¿Listo para tu aventura suiza?</h2>
            <p className="mb-8 text-lg opacity-90">
              Contacta con nosotros y comienza a diseñar la experiencia de tus sueños.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                <Link to="/contacto" className="w-full">Diseña tu viaje</Link>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-red-700 text-lg py-6">
                <Link to="/contacto" className="w-full text-white">Contáctanos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default ExperienciasPage;
