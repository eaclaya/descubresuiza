
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  CheckCircle2,
  Award
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const FleetSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  
  const vehicleImages = [
    "/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png",
    "/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png"
  ];
  
  const testimonials = [
    {
      text: "Los vehículos de Descubre Suiza son impecables, cómodos y modernos. Nuestro conductor fue muy profesional y los niños quedaron encantados con el WiFi y el espacio. Sin duda, la mejor forma de recorrer los Alpes.",
      author: "María López",
      location: "Tour de los Alpes Suizos",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      text: "Nuestro tour por Zúrich con Descubre Suiza fue una experiencia increíble. El vehículo era de lujo, con todos los detalles cuidados, y nuestro guía conocía hasta el último rincón de la ciudad. Volveremos seguro para el tour de los Alpes.",
      author: "Carlos Rodríguez",
      location: "Tour de Zurich",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      text: "Viajamos en familia y la experiencia fue inmejorable. El conductor nos recogió puntual en el hotel, el vehículo era espacioso y muy confortable, y pudimos visitar lugares que con un tour convencional hubiera sido imposible. Totalmente recomendable.",
      author: "Ana García",
      location: "Tour Privado por Lucerna",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      text: "Si buscas conocer Suiza a fondo y con la comodidad de un transporte de primera clase, Descubre Suiza es la mejor opción. Hicimos el tour fotográfico y las imágenes que conseguimos son espectaculares. El guía conocía los mejores puntos para tomar fotos.",
      author: "Miguel Fernández",
      location: "Tour Fotográfico",
      image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    }
  ];
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === vehicleImages.length - 1 ? 0 : prev + 1));
  };
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? vehicleImages.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };
  
  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="flota" className="py-20 bg-gradient-to-b from-white to-blue-50">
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
                  <img 
                    src={img} 
                    alt={`Mercedes-Benz Vehículo ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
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
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === index ? "bg-white w-8" : "bg-white/60"
                  }`}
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
            <div className="flex items-center mb-4">
              <div className="flex items-center mr-4">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              </div>
              <span className="text-gray-700 font-medium">5.0/5 en TripAdvisor</span>
            </div>
            
            <div className="relative overflow-hidden min-h-[120px]">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ 
                    opacity: activeTestimonial === index ? 1 : 0,
                    x: activeTestimonial === index ? 0 : 20
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                  style={{ display: activeTestimonial === index ? 'block' : 'none' }}
                >
                  <blockquote className="italic text-gray-600 mb-4">
                    "{testimonial.text}"
                  </blockquote>
                  
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author} 
                      className="w-10 h-10 rounded-full object-cover mr-3"
                    />
                    <div>
                      <p className="font-medium text-gray-800">{testimonial.author}</p>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="flex justify-between mt-6">
              <button 
                onClick={prevTestimonial}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-all"
                aria-label="Testimonio anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex gap-1">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeTestimonial === index ? "bg-red-600" : "bg-gray-300"
                    }`}
                    aria-label={`Ver testimonio ${index + 1}`}
                  ></button>
                ))}
              </div>
              
              <button 
                onClick={nextTestimonial}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition-all"
                aria-label="Siguiente testimonio"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FleetSection;
