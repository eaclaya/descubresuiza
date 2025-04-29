
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Star, ExternalLink, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Testimonios = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Testimonios de Clientes | Opiniones sobre Descubre Suiza | Tours en Suiza</title>
        <meta
          name="description"
          content="Lee opiniones reales de clientes que han disfrutado nuestros tours en Suiza ✓ Testimonios verificados ✓ Tours privados en Zúrich, Alpes y más ✓ Calificación 5/5 estrellas"
        />
        <link rel="canonical" href="https://descubresuiza.com/testimonios" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Testimonios de Clientes | Opiniones sobre Descubre Suiza" />
        <meta property="og:description" content="Lee opiniones reales de clientes que han disfrutado nuestros tours en Suiza. Testimonios verificados de nuestros tours privados en Zúrich, Alpes Suizos y Appenzell." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/testimonios" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/6930c7d3-88a2-4e06-b8c8-5955ad800ec0.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Testimonios de Clientes | Opiniones sobre Descubre Suiza" />
        <meta name="twitter:description" content="Lee opiniones reales de clientes que han disfrutado nuestros tours en Suiza. Testimonios verificados de nuestros tours privados." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/6930c7d3-88a2-4e06-b8c8-5955ad800ec0.png" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/testimonios" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/testimonios" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/testimonios" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/testimonios" />
      </Helmet>

      <Header />
      
      <main className="flex-grow pt-28 pb-20">
        <section className="bg-gradient-to-b from-white to-blue-50 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                La voz de nuestros clientes
              </span>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Testimonios Verificados en TripAdvisor
              </h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
                En Descubre Suiza nos enorgullece la calidad de nuestro servicio. Todas nuestras reseñas están verificadas por TripAdvisor, 
                garantizando opiniones auténticas de clientes reales que han experimentado nuestros tours.
              </p>
              
              <div className="flex justify-center items-center mt-6 mb-10">
                <a 
                  href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center bg-white rounded-lg shadow-md px-4 py-2 hover:shadow-lg transition-shadow"
                  title="Ver todas nuestras reseñas en TripAdvisor"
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
            
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl shadow-md p-8 mb-12">
                <div className="flex items-center mb-6">
                  <div className="bg-green-100 rounded-full p-3 mr-4">
                    <svg viewBox="0 0 24 24" className="w-8 h-8 text-green-600" fill="currentColor">
                      <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold mb-1">TripAdvisor Travelers' Choice</h2>
                    <p className="text-gray-600">
                      Reconocido entre el 10% de las mejores atracciones a nivel mundial
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6">
                  Nos enorgullece ser reconocidos con el prestigioso galardón Travelers' Choice de TripAdvisor, 
                  que nos sitúa entre el 10% de las mejores atracciones del mundo según las opiniones y valoraciones de viajeros de todo el mundo.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    <a 
                      href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      Leer nuestras reseñas
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  
                  <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                    <Link to="/tours" className="flex items-center">
                      Ver nuestros tours
                    </Link>
                  </Button>
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="mt-16 max-w-3xl mx-auto bg-white shadow-md rounded-lg overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <MessageCircle className="w-6 h-6 text-red-600 mr-2" />
                    <h2 className="text-xl font-bold">¿Has viajado con nosotros?</h2>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Nos encantaría conocer tu experiencia. Tu opinión nos ayuda a seguir mejorando y a que otros viajeros 
                    puedan conocer de primera mano cómo es viajar con Descubre Suiza.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button className="bg-red-600 hover:bg-red-700 text-white">
                      <Link to="/contacto" title="Enviar un testimonio sobre tu experiencia">
                        Enviar tu testimonio
                      </Link>
                    </Button>
                    <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                      <a 
                        href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        title="Escribir una reseña en TripAdvisor"
                      >
                        Escribir en TripAdvisor
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Testimonios;
