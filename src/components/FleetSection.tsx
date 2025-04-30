
import { motion } from "framer-motion";
import { CheckCircle2, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ImageCarousel from "@/components/ImageCarousel";

const FleetSection = () => {
  return (
    <section id="flota" className="bg-gradient-to-b from-white to-blue-50 py-[70px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Nuestra Flota de Vehículos
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Disfruta de la mejor experiencia de viaje en nuestra moderna flota de vehículos Mercedes-Benz, equipados con todas las comodidades para tu viaje por Suiza.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <ImageCarousel className="h-[400px]" />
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
            
            <div className="flex items-center mb-6">
              <Award className="text-yellow-500 w-5 h-5 mr-2" />
              <span className="text-sm text-gray-700 font-medium">Servicio de Calidad Certificada</span>
            </div>
            
            <Link to="/flota">
              <Button variant="outline" size="lg">
                Ver Toda Nuestra Flota
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FleetSection;
