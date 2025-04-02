
import { Star, MessageSquare, Quote, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";

const ReviewsSection = () => {
  const [activeTestimonialPage, setActiveTestimonialPage] = useState(0);
  
  const reviews = [
    {
      name: "Carlos Rodríguez",
      avatar: "CR",
      country: "España",
      tour: "Suiza Panorámica",
      date: "Marzo 2023",
      rating: 5,
      text: "Nuestro viaje a Suiza fue simplemente espectacular. Los paisajes son aún más impresionantes en persona que en las fotos. El guía fue muy profesional y nos mostró lugares que no habríamos descubierto por nuestra cuenta. El alojamiento de primera clase y la organización impecable.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Laura Martínez",
      avatar: "LM",
      country: "México",
      tour: "Gran Tour Suizo",
      date: "Enero 2023",
      rating: 5,
      text: "El tour Suiza Panorámica superó todas nuestras expectativas. La organización fue perfecta, los hoteles excelentes y las experiencias inolvidables. Sin duda, volveremos para conocer más de este hermoso país. Los trenes panorámicos son una experiencia que todos deberían vivir al menos una vez.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Javier García",
      avatar: "JG",
      country: "Argentina",
      tour: "Suiza Esencial",
      date: "Mayo 2023",
      rating: 5,
      text: "Una experiencia maravillosa. Los trenes panorámicos son impresionantes y las ciudades tienen un encanto único. El trato recibido fue excelente y pudimos disfrutar de cada momento sin preocupaciones. La gastronomía local fue otro de los puntos destacados del viaje, especialmente los quesos y chocolates.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Ana Fernández",
      avatar: "AF",
      country: "Colombia",
      tour: "Suiza Panorámica",
      date: "Febrero 2023",
      rating: 5,
      text: "Viajamos en familia y todos quedamos encantados. Las actividades estaban bien pensadas para todas las edades y el ritmo del tour permitía disfrutar sin agobios. Los Alpes suizos son impresionantes y las vistas desde el tren Glacier Express simplemente indescriptibles.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Miguel Ángel Herrera",
      avatar: "MH",
      country: "España",
      tour: "Gran Tour Suizo",
      date: "Abril 2023",
      rating: 4,
      text: "Un viaje muy completo que nos permitió conocer lo mejor de Suiza. El alojamiento fue excelente y los guías muy profesionales. Recomiendo especialmente las excursiones a los lagos y la visita a las fábricas de chocolate. Un pequeño inconveniente con el clima, pero la agencia lo solucionó perfectamente.",
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Patricia Gómez",
      avatar: "PG",
      country: "Chile",
      tour: "Suiza Personalizado",
      date: "Junio 2023",
      rating: 5,
      text: "Optamos por un tour personalizado y fue la mejor decisión. Pudimos ajustar el itinerario a nuestro ritmo e intereses. Los lugares seleccionados fueron maravillosos y el guía supo adaptarse perfectamente a lo que buscábamos. Una experiencia que repetiremos sin duda.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    // Nuevas reseñas adicionales
    {
      name: "Roberto Sánchez",
      avatar: "RS",
      country: "Colombia",
      tour: "Tour de los Alpes",
      date: "Julio 2023",
      rating: 5,
      text: "Increíble experiencia en los Alpes Suizos. Los vehículos Mercedes-Benz eran muy cómodos y el conductor muy profesional. Las vistas de las montañas nevadas son espectaculares y las paradas para tomar fotos perfectamente elegidas. Roger, nuestro guía, conoce cada rincón y nos contó historias fascinantes.",
      image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Elena Ramírez",
      avatar: "ER",
      country: "España",
      tour: "Zermatt y Matterhorn",
      date: "Agosto 2023",
      rating: 5,
      text: "Ver el Matterhorn al amanecer fue una experiencia que jamás olvidaré. Nuestro guía supo encontrar los mejores puntos para fotografiar este icónico pico. Además, la profesionalidad del equipo de Descubre Suiza hizo que todo fuera perfecto desde el primer momento. Los recomendaré a todos mis amigos.",
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Fernando López",
      avatar: "FL",
      country: "México",
      tour: "Experiencia Gastronómica",
      date: "Septiembre 2023",
      rating: 5,
      text: "El tour gastronómico por Suiza fue una delicia. Desde la fábrica de chocolate hasta la degustación de quesos en la montaña, cada experiencia fue memorable. Los guías conocen a los productores locales y pudimos probar productos que no están disponibles para el turismo convencional. ¡Un auténtico festín!",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Carolina Mendoza",
      avatar: "CM",
      country: "Perú",
      tour: "Invierno en Suiza",
      date: "Diciembre 2023",
      rating: 5,
      text: "Pasamos la Navidad en Suiza y fue mágico. Los pueblos decorados con luces, los mercadillos navideños, el chocolate caliente... ¡todo perfecto! La comodidad de los vehículos Mercedes fue muy valorada, especialmente en las carreteras nevadas. El chofer era muy experimentado y nos sentimos seguros en todo momento.",
      image: "https://images.unsplash.com/photo-1491349174775-aaafddd81942?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Alberto Gutiérrez",
      avatar: "AG",
      country: "Argentina",
      tour: "Fotógrafos en Suiza",
      date: "Octubre 2023",
      rating: 5,
      text: "Como fotógrafos aficionados, buscábamos los mejores lugares para capturar la esencia de Suiza. El equipo de Descubre Suiza conoce perfectamente los horarios y lugares con la mejor luz. Incluso nos llevaron a ubicaciones poco conocidas pero increíblemente fotogénicas. Volvimos con miles de fotos espectaculares.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      name: "Sofía Vega",
      avatar: "SV",
      country: "Chile",
      tour: "Tour Histórico",
      date: "Noviembre 2023",
      rating: 5,
      text: "El enfoque histórico de nuestro tour por Suiza nos permitió entender mucho mejor la cultura y tradiciones del país. Desde castillos medievales hasta edificios modernos, cada parada tenía una historia fascinante. Los guías son verdaderos expertos y responden a todas las preguntas con conocimiento y pasión.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80"
    }
  ];

  const stats = [
    { label: "Clientes satisfechos", value: "2,500+" },
    { label: "Tours realizados", value: "850+" },
    { label: "Años de experiencia", value: "15+" },
    { label: "Destinos en Suiza", value: "35+" }
  ];
  
  const itemsPerPage = 3;
  const totalPages = Math.ceil(reviews.length / itemsPerPage);
  
  const handleNextPage = () => {
    setActiveTestimonialPage((prev) => (prev + 1) % totalPages);
  };
  
  const handlePrevPage = () => {
    setActiveTestimonialPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-white to-blue-50">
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
            Miles de personas ya han descubierto Suiza con nosotros. Estas son algunas de sus experiencias y opiniones sobre nuestros servicios.
          </p>
          
          <div className="flex justify-center items-center mt-6">
            <a 
              href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center bg-white rounded-lg shadow-md px-4 py-2 hover:shadow-lg transition-shadow"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-green-600 mr-2" fill="currentColor">
                <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z"/>
              </svg>
              <div className="text-left">
                <div className="text-sm font-semibold">Ver todas las reseñas en TripAdvisor</div>
                <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-xs ml-1 text-gray-600">5.0 (124 reseñas)</span>
                </div>
              </div>
            </a>
          </div>
        </motion.div>
        
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.slice(activeTestimonialPage * itemsPerPage, (activeTestimonialPage * itemsPerPage) + itemsPerPage).map((review, index) => (
              <motion.div 
                key={`${review.name}-${activeTestimonialPage}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all relative"
              >
                <Quote className="absolute top-4 right-4 w-8 h-8 text-red-100" />
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                    <img 
                      src={review.image} 
                      alt={review.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold">{review.name}</div>
                    <div className="text-sm text-gray-500">{review.country}</div>
                  </div>
                </div>
                <div className="flex mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500 mb-4">
                  <span>{review.tour}</span>
                  <span>{review.date}</span>
                </div>
                <p className="text-gray-600 italic mb-2">"{review.text}"</p>
              </motion.div>
            ))}
          </div>
          
          {totalPages > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full h-10 w-10"
                onClick={handlePrevPage}
                aria-label="Testimonios anteriores"
              >
                <ArrowRight className="h-4 w-4 transform rotate-180" />
              </Button>
              
              <div className="flex space-x-1">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      activeTestimonialPage === i ? "bg-red-600 w-8" : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    onClick={() => setActiveTestimonialPage(i)}
                    aria-label={`Página de testimonios ${i + 1}`}
                  ></button>
                ))}
              </div>
              
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full h-10 w-10"
                onClick={handleNextPage}
                aria-label="Testimonios siguientes"
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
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
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                {reviews.slice(3, 5).map((review, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all"
                  >
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic mb-3">"{review.text.substring(0, 80)}..."</p>
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full overflow-hidden mr-2">
                        <img 
                          src={review.image} 
                          alt={review.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-medium">{review.name}</div>
                        <div className="text-xs text-gray-500">{review.tour}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="space-y-4 mt-6">
                {reviews.slice(6, 7).map((review, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all"
                  >
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic mb-3">"{review.text.substring(0, 80)}..."</p>
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full overflow-hidden mr-2">
                        <img 
                          src={review.image} 
                          alt={review.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-medium">{review.name}</div>
                        <div className="text-xs text-gray-500">{review.tour}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-red-50 p-4 rounded-lg flex items-center justify-center hover:bg-red-100 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-6 h-6 text-red-400 mr-2" />
                  <span className="text-sm text-red-600 font-medium">Tu opinión es importante</span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;
