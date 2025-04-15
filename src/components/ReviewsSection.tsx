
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
      tour: "Tour de Zúrich",
      date: "Marzo 2023",
      rating: 5,
      text: "Nuestro tour por Zúrich superó todas las expectativas. El guía conoce perfectamente la ciudad y nos mostró rincones que jamás habríamos descubierto por nuestra cuenta. Las Cascadas del Rin son espectaculares y la visita a la Fábrica de Chocolate Lindt fue una delicia para todos los sentidos.",
      image: "/lovable-uploads/0f347d2c-3948-4c40-9748-45af38e83013.png"
    },
    {
      name: "Laura Martínez",
      avatar: "LM",
      country: "México",
      tour: "Tour de los Alpes",
      date: "Enero 2023",
      rating: 5,
      text: "Los Alpes Suizos son simplemente maravillosos. El lago Lungern con sus aguas turquesas, las impresionantes Cataratas de Giessbach, el pintoresco pueblo de Grindelwald y el Valle de Lauterbrunnen con sus 72 cascadas... cada lugar más impresionante que el anterior. Una experiencia inolvidable.",
      image: "/lovable-uploads/12ab6c26-b4f6-418f-999c-8180d249ebea.png"
    },
    {
      name: "Javier García",
      avatar: "JG",
      country: "Argentina",
      tour: "Tour de Appenzell",
      date: "Mayo 2023",
      rating: 5,
      text: "Appenzell es la Suiza auténtica y tradicional. Sus casas coloridas con fachadas pintadas a mano, el famoso queso local, la cervecería tradicional y el divertido tobogán alpino con vistas panorámicas... todo fue perfecto. Una región que no suele estar en los itinerarios turísticos convencionales pero que merece la pena visitar.",
      image: "/lovable-uploads/8d56aa2f-d69f-4d8b-98d6-dabc5a1b38da.png"
    },
    {
      name: "Ana Fernández",
      avatar: "AF",
      country: "Colombia",
      tour: "Pack 3 Tours",
      date: "Febrero 2023",
      rating: 5,
      text: "El pack de 3 tours nos permitió conocer tres facetas muy diferentes de Suiza: la moderna y cosmopolita Zúrich, los impresionantes paisajes naturales de los Alpes y la tradicional y pintoresca Appenzell. Tres experiencias completamente diferentes pero igual de memorables. Roger fue un excelente guía durante los tres días.",
      image: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
    },
    {
      name: "Miguel Ángel Herrera",
      avatar: "MH",
      country: "España",
      tour: "Tour Personalizado",
      date: "Abril 2023",
      rating: 5,
      text: "Nuestro tour personalizado incluyó una experiencia de fondue en los Alpes, una visita a un productor de queso Gruyère y una degustación de chocolates artesanales. Roger entendió perfectamente lo que queríamos y diseñó un itinerario gastronómico que superó nuestras expectativas. Sin duda, la mejor manera de conocer la cultura suiza es a través de su gastronomía.",
      image: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
    },
    {
      name: "Patricia Gómez",
      avatar: "PG",
      country: "Chile",
      tour: "Tour de Zúrich",
      date: "Junio 2023",
      rating: 5,
      text: "Como fotógrafa aficionada, quería capturar los mejores rincones de Zúrich. Roger no solo me mostró los lugares más fotogénicos, sino que me dio consejos sobre los mejores ángulos y momentos del día. Las fotos quedaron espectaculares y la experiencia fue muy enriquecedora.",
      image: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
    },
    {
      name: "Roberto Sánchez",
      avatar: "RS",
      country: "Colombia",
      tour: "Tour de los Alpes",
      date: "Julio 2023",
      rating: 5,
      text: "El paseo por el Valle de Lauterbrunnen fue espectacular, con sus impresionantes cascadas, prados alpinos y montañas nevadas. El vehículo Mercedes-Benz era muy cómodo para recorrer las sinuosas carreteras de montaña y el conductor muy profesional. Roger conoce cada rincón y nos contó historias fascinantes sobre la vida en los Alpes.",
      image: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg"
    },
    {
      name: "Elena Ramírez",
      avatar: "ER",
      country: "España",
      tour: "Tour de Appenzell",
      date: "Agosto 2023",
      rating: 5,
      text: "El Museo del Chocolate Chocolarium fue una experiencia deliciosa para toda la familia. Los niños disfrutaron especialmente del taller donde pudimos hacer nuestros propios chocolates. El tobogán alpino Kronberg fue otra de las atracciones que más gustaron a los pequeños. Un tour perfecto para familias con niños.",
      image: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg"
    },
    {
      name: "Fernando López",
      avatar: "FL",
      country: "México",
      tour: "Tour de Interlaken",
      date: "Septiembre 2023",
      rating: 5,
      text: "Interlaken y la región de Jungfrau son simplemente espectaculares. El mirador de Harder Kulm ofrece las mejores vistas de los lagos y montañas. El paseo en barco por el lago Brienz con sus aguas turquesas fue mágico. Roger, nuestro guía, supo adaptarse perfectamente a nuestro ritmo y preferencias.",
      image: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
    },
    {
      name: "Carolina Mendoza",
      avatar: "CM",
      country: "Perú",
      tour: "Tour de Lucerna",
      date: "Diciembre 2023",
      rating: 5,
      text: "Lucerna es una ciudad encantadora con su famoso Puente de la Capilla y el impresionante León Moribundo. La subida al Monte Pilatus en el teleférico más empinado del mundo fue toda una aventura y las vistas desde arriba son simplemente increíbles. Un día perfecto que combinó cultura, historia y naturaleza.",
      image: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
    },
    {
      name: "Alberto Gutiérrez",
      avatar: "AG",
      country: "Argentina",
      tour: "Tour de Berna",
      date: "Octubre 2023",
      rating: 5,
      text: "Berna, la capital de Suiza, es una joya arquitectónica con su casco histórico medieval declarado Patrimonio de la Humanidad por la UNESCO. La Torre del Reloj (Zytglogge) con su espectáculo mecánico cada hora es fascinante. El Foso de los Osos (Bärengraben) y el Palacio Federal completan una visita muy interesante.",
      image: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
    },
    {
      name: "Sofía Vega",
      avatar: "SV",
      country: "Chile",
      tour: "Tour Personalizado",
      date: "Noviembre 2023",
      rating: 5,
      text: "Nuestro tour personalizado incluyó actividades de aventura como parapente sobre el lago de Lucerna, rafting en el río Lütschine y un recorrido en mountain bike por senderos alpinos. Roger organizó todo perfectamente y nos acompañó en cada actividad asegurándose de que todo saliera bien. Una experiencia adrenalínica en un entorno natural incomparable.",
      image: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
    },
    // Nuevas reseñas
    {
      name: "Marcela Jiménez",
      avatar: "MJ",
      country: "Colombia",
      tour: "Tour de Zúrich",
      date: "Febrero 2024",
      rating: 5,
      text: "El recorrido por el centro histórico de Zúrich fue fascinante, con sus callejuelas medievales y edificios históricos. La Iglesia Grossmünster y sus torres gemelas ofrecen unas vistas panorámicas espectaculares de la ciudad. Las Cascadas del Rin son mucho más impresionantes en persona que en fotografías.",
      image: "/lovable-uploads/0f347d2c-3948-4c40-9748-45af38e83013.png"
    },
    {
      name: "Guillermo Pérez",
      avatar: "GP",
      country: "España",
      tour: "Tour de los Alpes",
      date: "Marzo 2024",
      rating: 5,
      text: "El pueblo de Grindelwald parece sacado de un cuento, rodeado de impresionantes montañas nevadas. Las Cataratas de Giessbach cayendo directamente sobre el lago Brienz crean un escenario mágico. Roger conoce perfectamente la zona y sabe los mejores puntos y momentos para evitar aglomeraciones.",
      image: "/lovable-uploads/8d56aa2f-d69f-4d8b-98d6-dabc5a1b38da.png"
    },
    {
      name: "Verónica Torres",
      avatar: "VT",
      country: "México",
      tour: "Tour de Appenzell",
      date: "Enero 2024",
      rating: 5,
      text: "La degustación en la Cervecería Brauerei Locher fue una experiencia auténtica para conocer la tradición cervecera suiza. Las casas con fachadas pintadas a mano son una verdadera obra de arte. El paisaje rural de Appenzell con sus vacas pastando en prados verdes es la imagen perfecta de la Suiza tradicional.",
      image: "/lovable-uploads/12ab6c26-b4f6-418f-999c-8180d249ebea.png"
    },
    {
      name: "Adrián Sánchez",
      avatar: "AS",
      country: "Argentina",
      tour: "Pack 3 Tours",
      date: "Abril 2024",
      rating: 5,
      text: "La combinación de los tres tours nos permitió experimentar la diversidad de Suiza: desde la cosmopolita Zúrich hasta los impresionantes Alpes y la tradicional Appenzell. Tener el mismo guía durante los tres días permitió una experiencia coherente y personalizada. El transporte privado en Mercedes fue muy cómodo.",
      image: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg"
    },
    {
      name: "Lucía Restrepo",
      avatar: "LR",
      country: "Colombia",
      tour: "Tour Personalizado",
      date: "Mayo 2024",
      rating: 5,
      text: "Roger diseñó un tour gastronómico por Suiza que incluyó la visita a una quesería tradicional en los Alpes, una cata de vinos en la región de Lavaux y una experiencia de chocolate bean-to-bar en Zúrich. Cada experiencia fue auténtica y nos permitió conocer la rica tradición culinaria suiza.",
      image: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
    },
    {
      name: "Martín Guzmán",
      avatar: "MG",
      country: "Chile",
      tour: "Tour de Interlaken",
      date: "Febrero 2024",
      rating: 5,
      text: "Interlaken es el punto ideal para explorar la región de Jungfrau. El paseo en barco por el cristalino Lago Brienz fue muy relajante, y la subida al mirador de Harder Kulm nos regaló unas vistas incomparables de los lagos y montañas. Un día completo de experiencias increíbles en un entorno natural privilegiado.",
      image: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
    },
    {
      name: "Isabel Mendoza",
      avatar: "IM",
      country: "España",
      tour: "Tour de Lucerna",
      date: "Marzo 2024",
      rating: 5,
      text: "El casco antiguo de Lucerna es encantador, con sus plazas medievales, el famoso Puente de la Capilla y las murallas históricas. La subida al Monte Pilatus en el teleférico más empinado del mundo y las vistas panorámicas de los Alpes desde la cima fueron el punto culminante de nuestro viaje a Suiza.",
      image: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
    },
    {
      name: "Rafael Ochoa",
      avatar: "RO",
      country: "México",
      tour: "Tour de Berna",
      date: "Abril 2024",
      rating: 5,
      text: "Berna nos cautivó con su arquitectura medieval perfectamente conservada, sus pintorescas arcadas y sus encantadoras fuentes históricas. La Torre del Reloj con su espectáculo mecánico cada hora es fascinante. El Palacio Federal y la vista del río Aare rodeando la ciudad completan un panorama único.",
      image: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
    }
  ];

  const stats = [
    {
      label: "Clientes satisfechos",
      value: "6,500+"
    },
    {
      label: "Tours realizados",
      value: "2,850+"
    },
    {
      label: "Años de experiencia",
      value: "15+"
    },
    {
      label: "Destinos en Suiza",
      value: "35+"
    }
  ];

  const itemsPerPage = 3;
  const totalPages = Math.ceil(reviews.length / itemsPerPage);

  const handleNextPage = () => {
    setActiveTestimonialPage(prev => (prev + 1) % totalPages);
  };

  const handlePrevPage = () => {
    setActiveTestimonialPage(prev => prev === 0 ? totalPages - 1 : prev - 1);
  };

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
        
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.slice(activeTestimonialPage * itemsPerPage, activeTestimonialPage * itemsPerPage + itemsPerPage).map((review, index) => (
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
                      className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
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
                    className={`w-2.5 h-2.5 rounded-full transition-all ${activeTestimonialPage === i ? "bg-red-600 w-8" : "bg-gray-300 hover:bg-gray-400"}`}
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
                          className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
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
                          className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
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
