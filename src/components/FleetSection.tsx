
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, CheckCircle2, Award } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const FleetSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const vehicleImages = ["/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png", "/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png"];
  
  const nextSlide = () => {
    setCurrentSlide(prev => prev === vehicleImages.length - 1 ? 0 : prev + 1);
  };
  
  const prevSlide = () => {
    setCurrentSlide(prev => prev === 0 ? vehicleImages.length - 1 : prev - 1);
  };
  
  return (
    <section id="flota" className="bg-gradient-to-b from-white to-blue-50 py-[70px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            Viaja con Estilo y Confort
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Nuestra Flota de Vehículos
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Disfruta de la mejor experiencia de viaje en nuestra moderna flota de vehículos Mercedes-Benz, equipados con todas las comodidades para tu viaje por Suiza.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
          <div className="relative overflow-hidden rounded-xl shadow-lg h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
            
            <div className="relative w-full h-full">
              {vehicleImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: currentSlide === index ? 1 : 0,
                    scale: currentSlide === index ? 1 : 1.1
                  }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                  style={{ display: currentSlide === index ? 'block' : 'none' }}
                >
                  <img src={img} alt={`Mercedes-Benz Vehículo ${index + 1}`} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
            
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition-all duration-300"
              aria-label="Vehículo anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition-all duration-300"
              aria-label="Siguiente vehículo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
              {vehicleImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentSlide === index ? "bg-white w-8" : "bg-white/60"}`}
                  aria-label={`Ir al vehículo ${index + 1}`}
                ></button>
              ))}
            </div>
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
                  <h4 className="font-semibold text-gray-800">Tecnología de Vanguardia</h4>
                  <p className="text-sm text-gray-600">Conectividad WiFi, sistema de navegación GPS y entretenimiento a bordo para que no te falte nada.</p>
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
                  <p className="text-sm text-gray-600">Diferentes modelos y configuraciones para grupos de todos los tamaños, desde parejas hasta grupos de hasta 7 personas.</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button asChild className="bg-red-600 hover:bg-red-700 text-white">
                <Link to="/flota">Ver Toda Nuestra Flota</Link>
              </Button>
              
              <div className="flex items-center">
                <Award className="text-yellow-500 w-5 h-5 mr-2" />
                <span className="text-sm text-gray-700 font-medium">Servicio de Calidad Certificada</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden relative">
          <div className="p-6 md:p-8">
            <div className="flex items-center mb-6">
              <div className="flex items-center mr-4">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              </div>
              <span className="text-gray-700 font-medium">5.0/5 en TripAdvisor</span>
            </div>
            
            <div className="flex flex-col md:flex-row items-center md:justify-between">
              <div className="mb-6 md:mb-0 md:max-w-md">
                <p className="italic text-gray-600 mb-4">
                  "Descubre las experiencias auténticas de nuestros clientes en TripAdvisor. Más de 400 reseñas verificadas avalan la calidad de nuestro servicio y la excepcionalidad de nuestras experiencias en Suiza."
                </p>
                <Button asChild variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                  <a 
                    href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    Ver todas las reseñas en TripAdvisor
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-3">
                  <svg viewBox="0 0 24 24" className="w-12 h-12 text-green-600" fill="currentColor">
                    <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-1">Travelers' Choice 2024</h4>
                <p className="text-sm text-gray-600">Entre el 10% de las mejores atracciones en todo el mundo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FleetSection;
