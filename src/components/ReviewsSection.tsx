
import { Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ReviewsSection = () => {
  const stats = [
    {
      label: "Años de experiencia",
      value: "5"
    },
    {
      label: "Tours realizados",
      value: "2,550+"
    }
  ];

  return (
    <section id="reviews" className="bg-gradient-to-b from-white to-blue-50 py-[70px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            Testimonios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Lo que dicen nuestros viajeros
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Miles de personas ya han descubierto Suiza con nosotros. Visita nuestro perfil en TripAdvisor para ver todas las opiniones verificadas de nuestros clientes.
          </p>
          
          <div className="flex justify-center items-center mt-6">
            <a 
              href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center bg-white rounded-lg shadow-md px-4 py-2 hover:shadow-lg transition-shadow"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-green-600 mr-2" fill="currentColor">
                <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z" />
              </svg>
              <div className="text-left">
                <div className="text-sm font-semibold">Ver todas las reseñas en TripAdvisor</div>
                <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-xs ml-1 text-gray-600">5.0 (432 reseñas)</span>
                </div>
              </div>
            </a>
          </div>
        </motion.div>

        <div className="flex justify-center my-12">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <a 
              href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center"
            >
              Ver todas nuestras reseñas
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 pt-16 border-t border-gray-200"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                La Experiencia Suiza
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">Cifras que hablan por sí solas</h3>
              <p className="text-gray-600 mb-8">
                A lo largo de los años, nos hemos consolidado como especialistas en viajes a Suiza, ofreciendo experiencias de calidad y generando momentos inolvidables para nuestros clientes.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-3xl font-bold text-red-600 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Link to="/tours">Reserva tu experiencia</Link>
                </Button>
              </div>
            </div>
            
            <div className="flex justify-center items-center">
              <div className="bg-white p-8 rounded-xl shadow-md max-w-md">
                <div className="flex justify-center mb-6">
                  <svg viewBox="0 0 24 24" className="w-12 h-12 text-green-600" fill="currentColor">
                    <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-center mb-4">TripAdvisor Travelers' Choice</h4>
                <p className="text-gray-600 text-center mb-6">
                  Nos enorgullece haber sido reconocidos con el prestigioso galardón Travelers' Choice de TripAdvisor, que nos posiciona entre el 10% de las mejores atracciones del mundo.
                </p>
                <div className="flex justify-center">
                  <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                    <a 
                      href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Leer opiniones
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;
