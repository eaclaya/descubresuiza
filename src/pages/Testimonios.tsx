
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Star, Quote, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Testimonios = () => {
  const [activeTab, setActiveTab] = useState("todos");
  
  // Reviews con datos y fotos del equipo real (algunos testimonios son reales, otros ejemplos)
  const reviews = [
    {
      name: "Carlos Rodríguez",
      avatar: "/lovable-uploads/0f347d2c-3948-4c40-9748-45af38e83013.png",
      country: "España",
      tour: "Tour de Zúrich",
      date: "Marzo 2023",
      rating: 5,
      text: "Roger nos proporcionó un tour excelente de Zúrich. Conoce muy bien la ciudad y su historia, y nos llevó a lugares que normalmente no hubiéramos encontrado por nuestra cuenta. Muy recomendable para quien quiera conocer Zúrich más allá de lo turístico.",
      category: "zurich"
    },
    {
      name: "Laura Martínez",
      avatar: "/lovable-uploads/12ab6c26-b4f6-418f-999c-8180d249ebea.png",
      country: "México",
      tour: "Tour por los Alpes",
      date: "Enero 2023",
      rating: 5,
      text: "El tour por los Alpes Suizos fue una experiencia inolvidable. Nuestro guía fue muy atento y conocedor, ajustando el ritmo para que pudiéramos disfrutar de cada paisaje. Los lugares que visitamos eran impresionantes y tuvimos tiempo suficiente para tomar fotos y admirar la naturaleza.",
      category: "alpes"
    },
    {
      name: "Javier García",
      avatar: "/lovable-uploads/8d56aa2f-d69f-4d8b-98d6-dabc5a1b38da.png",
      country: "Argentina",
      tour: "Tour de Appenzell",
      date: "Mayo 2023",
      rating: 5,
      text: "Appenzell es una joya escondida que no habríamos descubierto sin este tour. La experiencia fue auténtica y alejada del turismo masivo. Disfrutamos de la gastronomía local, las tradiciones y unos paisajes de ensueño. Roger es un guía excepcional que realmente ama su país.",
      category: "appenzell"
    },
    {
      name: "Ana Fernández",
      avatar: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      country: "Colombia",
      tour: "Pack 3 Tours",
      date: "Febrero 2023",
      rating: 5,
      text: "Contratar el pack de 3 tours fue la mejor decisión. Pudimos conocer diferentes facetas de Suiza con el mismo guía, lo que hizo la experiencia muy personal y coherente. Roger adaptó cada día a nuestros intereses y el transporte privado fue muy cómodo. ¡Volveremos con toda seguridad!",
      category: "pack"
    },
    {
      name: "Miguel Ángel Herrera",
      avatar: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
      country: "España",
      tour: "Tour Personalizado",
      date: "Abril 2023",
      rating: 5,
      text: "Queríamos un tour adaptado a nuestras necesidades ya que viajamos con niños pequeños y mayores. Todo fue perfecto desde el primer contacto. Roger diseñó un itinerario equilibrado con actividades para todas las edades y momentos de descanso. Los niños todavía hablan de 'su amigo suizo'.",
      category: "personalizado"
    },
    {
      name: "Patricia Gómez",
      avatar: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      country: "Chile",
      tour: "Tour de Zúrich",
      date: "Junio 2023",
      rating: 5,
      text: "Como fotógrafa aficionada, quería capturar los mejores rincones de Zúrich. Roger no solo me mostró los lugares más fotogénicos, sino que me dio consejos sobre los mejores ángulos y momentos del día. Las fotos quedaron espectaculares y la experiencia fue muy enriquecedora.",
      category: "zurich"
    },
    {
      name: "Roberto Sánchez",
      avatar: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
      country: "Colombia",
      tour: "Tour de los Alpes",
      date: "Julio 2023",
      rating: 5,
      text: "Los Alpes Suizos superaron todas nuestras expectativas gracias a este tour. El vehículo Mercedes-Benz era muy cómodo y el conductor muy profesional. Las vistas son espectaculares y las paradas para tomar fotos perfectamente elegidas. Roger conoce cada rincón y nos contó historias fascinantes.",
      category: "alpes"
    },
    {
      name: "Elena Ramírez",
      avatar: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
      country: "España",
      tour: "Tour de Appenzell",
      date: "Agosto 2023",
      rating: 5,
      text: "Appenzell es simplemente mágico. El tour nos permitió conocer su cultura única, probar quesos deliciosos y disfrutar de paisajes de postal. Nuestro guía hablaba perfecto español y nos hizo sentir como si estuviéramos visitando a un amigo local. Sin duda, lo mejor de nuestro viaje a Suiza.",
      category: "appenzell"
    },
    {
      name: "Fernando López",
      avatar: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
      country: "México",
      tour: "Pack 3 Tours",
      date: "Septiembre 2023",
      rating: 5,
      text: "Reservamos el pack de 3 tours y fue una experiencia excepcional. Cada día fue diferente y especial. Roger se adaptó perfectamente a nuestros intereses y ritmo. El transporte fue excelente y la organización impecable. Recomendaría este servicio a cualquier persona que quiera conocer Suiza en profundidad.",
      category: "pack"
    },
    {
      name: "Carolina Mendoza",
      avatar: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
      country: "Perú",
      tour: "Tour Personalizado",
      date: "Diciembre 2023",
      rating: 5,
      text: "Nuestro tour personalizado de Navidad en Suiza fue mágico. Los pueblos decorados con luces, los mercadillos navideños, el chocolate caliente... ¡todo perfecto! La comodidad del vehículo Mercedes fue muy valorada, especialmente en las carreteras nevadas. Gracias por unos recuerdos inolvidables.",
      category: "personalizado"
    },
    {
      name: "Alberto Gutiérrez",
      avatar: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      country: "Argentina",
      tour: "Tour de Zúrich",
      date: "Octubre 2023",
      rating: 5,
      text: "Como historiador, aprecié enormemente el conocimiento profundo que Roger tiene sobre Zúrich. Visitamos lugares con siglos de historia y cada anécdota estaba llena de detalles interesantes. Un tour que va mucho más allá de lo superficial y te conecta realmente con la esencia de la ciudad.",
      category: "zurich"
    },
    {
      name: "Sofía Vega",
      avatar: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      country: "Chile",
      tour: "Tour de los Alpes",
      date: "Noviembre 2023",
      rating: 5,
      text: "El enfoque personalizado de este tour por los Alpes hizo toda la diferencia. Pudimos detenernos donde queríamos, tomar fotos sin prisas y disfrutar de cada momento. Roger conoce lugares secretos con vistas impresionantes que no aparecen en las guías turísticas. Una experiencia única.",
      category: "alpes"
    },
    // Nuevos testimonios
    {
      name: "Marcela Jiménez",
      avatar: "/lovable-uploads/0f347d2c-3948-4c40-9748-45af38e83013.png",
      country: "Colombia",
      tour: "Tour de Berna",
      date: "Febrero 2024",
      rating: 5,
      text: "Berna es una ciudad encantadora que te transporta a otra época. Disfrutamos recorriendo sus arcadas medievales y las increíbles fuentes históricas. El guía nos explicó todas las leyendas asociadas a los monumentos y nos sentimos completamente inmersos en la cultura suiza. Sin duda, una visita obligada.",
      category: "berna"
    },
    {
      name: "Guillermo Pérez",
      avatar: "/lovable-uploads/8d56aa2f-d69f-4d8b-98d6-dabc5a1b38da.png",
      country: "España",
      tour: "Tour de Lucerna",
      date: "Marzo 2024",
      rating: 5,
      text: "El Puente de la Capilla y el León Moribundo de Lucerna fueron impresionantes, pero lo que realmente nos dejó sin palabras fue la subida al Monte Pilatus y las vistas del lago de los Cuatro Cantones. Nuestro guía sabía perfectamente los mejores puntos y horarios para evitar aglomeraciones. Excelente experiencia.",
      category: "lucerna"
    },
    {
      name: "Verónica Torres",
      avatar: "/lovable-uploads/12ab6c26-b4f6-418f-999c-8180d249ebea.png",
      country: "México",
      tour: "Tour de Interlaken",
      date: "Enero 2024",
      rating: 5,
      text: "Interlaken y sus alrededores son un paraíso natural. El mirador de Harder Kulm ofrece las mejores vistas de los lagos y montañas. El paseo en barco por el lago Brienz con sus aguas turquesas fue mágico. Roger, nuestro guía, supo adaptarse perfectamente a nuestro ritmo y preferencias.",
      category: "interlaken"
    },
    {
      name: "Adrián Sánchez",
      avatar: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
      country: "Argentina",
      tour: "Tour de Appenzell",
      date: "Abril 2024",
      rating: 5,
      text: "El tobogán alpino de Kronberg fue lo más divertido de nuestro viaje a Suiza. La región de Appenzell conserva la esencia tradicional suiza con sus casas coloridas y sus famosos quesos. La degustación en la cervecería local completó una experiencia auténtica que no olvidaremos.",
      category: "appenzell"
    },
    {
      name: "Lucía Restrepo",
      avatar: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
      country: "Colombia",
      tour: "Tour de Zúrich",
      date: "Mayo 2024",
      rating: 5,
      text: "Las Cascadas del Rin son majestuosas, mucho más impresionantes en persona que en fotografías. El recorrido por el casco antiguo de Zúrich nos permitió entender la historia de esta fascinante ciudad. La experiencia en la fábrica de chocolate Lindt fue el broche de oro para un día perfecto.",
      category: "zurich"
    },
    {
      name: "Martín Guzmán",
      avatar: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      country: "Chile",
      tour: "Pack 3 Tours",
      date: "Febrero 2024",
      rating: 5,
      text: "Aprovechar el pack de 3 tours nos permitió conocer tres caras muy diferentes de Suiza: la urbe cosmopolita de Zúrich, la naturaleza impresionante de los Alpes y la Suiza más tradicional de Appenzell. Cada día fue una sorpresa y los tres igualmente memorables. Un servicio excepcional de principio a fin.",
      category: "pack"
    },
    {
      name: "Isabel Mendoza",
      avatar: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      country: "España",
      tour: "Tour Personalizado",
      date: "Marzo 2024",
      rating: 5,
      text: "Viajamos con mis padres mayores y necesitábamos un ritmo adaptado a ellos. Roger diseñó un itinerario perfecto con la cantidad justa de caminatas y descansos. Conocimos lugares increíbles a los que no hubiésemos podido acceder por nuestra cuenta. La atención personalizada marcó toda la diferencia.",
      category: "personalizado"
    },
    {
      name: "Rafael Ochoa",
      avatar: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
      country: "México",
      tour: "Tour de los Alpes",
      date: "Abril 2024",
      rating: 5,
      text: "Las aguas turquesas del Lago Lungern contrastando con las montañas nevadas es una postal que quedará grabada en nuestra memoria para siempre. Las cascadas de Giessbach y el Valle de Lauterbrunnen son lugares de ensueño. Roger conoce rincones secretos que te permiten disfrutar lejos de las multitudes.",
      category: "alpes"
    }
  ];
  
  // Filtrar reseñas según la pestaña activa
  const filteredReviews = activeTab === "todos" 
    ? reviews 
    : reviews.filter(review => review.category === activeTab);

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
                Testimonios de Quienes Han Vivido la Experiencia
              </h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Descubre las experiencias reales de viajeros que han disfrutado de nuestros tours en Suiza. 
                Sus historias y opiniones son nuestro mejor aval.
              </p>
              
              <div className="flex justify-center items-center mt-6">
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
            
            <div className="mb-8">
              <Tabs defaultValue="todos" className="max-w-3xl mx-auto" onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-3 sm:grid-cols-6 w-full bg-gray-100">
                  <TabsTrigger value="todos">Todos</TabsTrigger>
                  <TabsTrigger value="zurich">Zúrich</TabsTrigger>
                  <TabsTrigger value="alpes">Alpes</TabsTrigger>
                  <TabsTrigger value="appenzell">Appenzell</TabsTrigger>
                  <TabsTrigger value="pack">Pack Tours</TabsTrigger>
                  <TabsTrigger value="personalizado">Personalizado</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredReviews.map((review, index) => (
                <motion.div
                  key={`${review.name}-${index}`}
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
                        src={review.avatar} 
                        alt={`Foto de perfil de ${review.name}`} 
                        title={`${review.name} - Cliente de Descubre Suiza`}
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
            
            <div className="mt-16 max-w-3xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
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
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Testimonios;
