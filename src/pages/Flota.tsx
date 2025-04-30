
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { CheckCircle2, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Flota = () => {
  return (
    <>
      <Helmet>
        <title>Nuestra Flota | Descubre Suiza</title>
        <meta name="description" content="Conoce nuestra moderna flota de vehículos Mercedes-Benz equipados con todas las comodidades para tu viaje por Suiza." />
      </Helmet>
      
      <Header />
      
      <main className="pt-10 py-0">
        {/* Banner principal */}
        <section className="bg-gradient-to-r from-red-700 to-red-900 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Nuestra Flota de Vehículos</h1>
              <p className="text-xl md:text-2xl">Disfruta de la mejor experiencia de viaje en nuestra moderna flota de vehículos Mercedes-Benz, equipados con todas las comodidades para tu viaje por Suiza.</p>
            </div>
          </div>
        </section>

        {/* Sección principal de la flota */}
        <section className="py-20 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
              <div className="relative overflow-hidden rounded-xl shadow-lg h-[400px]">
                <img 
                  src="/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png" 
                  alt="Mercedes-Benz Vehículo" 
                  className="w-full h-full object-cover" 
                />
              </div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Flota Premium Mercedes-Benz</h3>
                <p className="text-gray-600 mb-6">
                  En Descubre Suiza, la calidad y el confort son nuestra prioridad. Nuestra flota de vehículos Mercedes-Benz combina elegancia y funcionalidad para que tu experiencia en Suiza sea perfecta desde el primer momento.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Máximo Confort</h4>
                      <p className="text-sm text-gray-600">Asientos ergonómicos, climatización avanzada y generoso espacio interior para que disfrutes cada kilómetro.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Seguridad Garantizada</h4>
                      <p className="text-sm text-gray-600">Vehículos equipados con los más avanzados sistemas de seguridad y conductores profesionales.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Capacidad Adaptable</h4>
                      <p className="text-sm text-gray-600">Diferentes modelos y configuraciones para grupos de todos los tamaños, desde parejas hasta grupos de hasta 8 personas.</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Award className="text-yellow-500 w-5 h-5 mr-2" />
                  <span className="text-sm text-gray-700 font-medium">Servicio de Calidad Certificada</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
};

export default Flota;
