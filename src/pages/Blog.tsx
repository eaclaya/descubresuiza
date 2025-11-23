import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Search, Calendar, User, Tag, ArrowRight, Filter, Clock, Eye, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";
import { TourCard, BlogPost } from "./tours/components/TourCard";
import { motion } from "framer-motion";

// Categorías del blog
const categories = [
  "Todos", "Turismo", "Cultura", "Gastronomía", "Historia", "Naturaleza", "Consejos", "Festivales", "Ciudades"
];

// Posts del blog
const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Los 10 paisajes más impresionantes de los Alpes Suizos",
    excerpt: "Descubre los rincones más espectaculares de los Alpes Suizos, desde glaciares majestuosos hasta lagos cristalinos rodeados de montañas.",
    description: "Los Alpes Suizos son, sin duda, uno de los paisajes más espectaculares del mundo. Con sus picos nevados, lagos turquesa y valles verdosos, ofrecen un escenario natural que parece sacado de un cuento de hadas.",
    category: "Naturaleza",
    image_url: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sara López",
    date: "15 mayo, 2023",
    readTime: "7 min",
    viewCount: 1458,
    tags: ["Alpes", "Montañas", "Paisajes", "Naturaleza"],
    type: "featured"
  },
  {
    id: 2,
    title: "Guía completa para viajar en tren por Suiza",
    excerpt: "Todo lo que necesitas saber sobre el sistema ferroviario suizo, pases, rutas panorámicas y consejos para aprovechar al máximo tu viaje en tren.",
    description: "Viajar en tren por Suiza es una de las experiencias más placenteras y convenientes que puedes disfrutar en este país alpino. La red ferroviaria suiza es reconocida mundialmente por su eficiencia, puntualidad y las impresionantes vistas que ofrece durante los trayectos.",
    category: "Consejos",
    image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Jorge Martínez",
    date: "2 abril, 2023",
    readTime: "9 min",
    viewCount: 1245,
    tags: ["Transporte", "Trenes", "Swiss Pass", "Rutas"],
    type: "featured"
  },
  {
    id: 3,
    title: "La fondue suiza: historia, variantes y mejores lugares para probarla",
    excerpt: "Un recorrido por el plato nacional suizo, su origen, las diferentes variantes regionales y los mejores restaurantes para degustarla.",
    description: "La fondue es quizás el plato suizo más emblemático, una experiencia culinaria social que invita a compartir y disfrutar. Este plato tradicional consiste en queso fundido en el que se sumergen trozos de pan, pero hay mucho más detrás de esta aparentemente simple preparación.",
    category: "Gastronomía",
    image_url: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Álvaro García",
    date: "18 marzo, 2023",
    readTime: "6 min",
    viewCount: 987,
    tags: ["Gastronomía", "Fondue", "Restaurantes", "Queso"],
    type: "featured"
  },
  {
    id: 4,
    title: "Zúrich: qué ver y hacer en 48 horas",
    excerpt: "Guía para aprovechar al máximo un fin de semana en la ciudad más grande de Suiza. Descubre sus rincones, museos y mejores restaurantes.",
    description: "Zúrich, la ciudad más grande de Suiza, combina a la perfección modernidad y tradición. A orillas del lago que lleva su nombre y con el río Limmat atravesando su centro histórico, esta metrópolis ofrece infinidad de actividades para un fin de semana perfecto.",
    category: "Ciudades",
    image_url: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sandra Pérez",
    date: "5 febrero, 2023",
    readTime: "8 min",
    viewCount: 876,
    tags: ["Zúrich", "Ciudad", "Fin de semana", "Turismo"]
  },
  {
    id: 5,
    title: "La historia de los relojes suizos: tradición y excelencia",
    excerpt: "Un fascinante recorrido por la historia de la relojería suiza, sus marcas emblemáticas y por qué es sinónimo de calidad en todo el mundo.",
    description: "La relojería suiza es mucho más que una industria: es un arte, un símbolo de precisión y excelencia que ha perdurado durante siglos. Desde pequeños talleres artesanales hasta prestigiosas marcas internacionales, la historia de los relojes suizos es un testimonio del ingenio humano y la búsqueda de la perfección.",
    category: "Historia",
    image_url: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Roger Federer",
    date: "20 enero, 2023",
    readTime: "10 min",
    viewCount: 754,
    tags: ["Relojes", "Historia", "Artesanía", "Lujo"]
  },
  {
    id: 6,
    title: "Festivales tradicionales suizos que no te puedes perder",
    excerpt: "Conoce las celebraciones más coloridas y auténticas de Suiza, desde carnavales alpinos hasta fiestas de la vendimia y combates de vacas.",
    description: "Suiza es un país rico en tradiciones y festivales que se remontan a siglos atrás. Estos festivales, muchos de ellos declarados Patrimonio Cultural Inmaterial por la UNESCO, ofrecen una ventana única a la cultura, la historia y las costumbres locales.",
    category: "Festivales",
    image_url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sebas Rodríguez",
    date: "7 diciembre, 2022",
    readTime: "7 min",
    viewCount: 652,
    tags: ["Festivales", "Tradiciones", "Cultura", "Eventos"]
  },
  {
    id: 7,
    title: "Las mejores rutas de senderismo en Suiza para todos los niveles",
    excerpt: "Desde paseos familiares hasta desafiantes travesías alpinas, descubre las mejores rutas de senderismo en el paraíso de los excursionistas.",
    description: "Con más de 65.000 kilómetros de senderos señalizados, Suiza es un auténtico paraíso para los amantes del senderismo. La diversidad de rutas permite a excursionistas de todos los niveles disfrutar de paisajes impresionantes, desde suaves colinas hasta desafiantes cumbres alpinas.",
    category: "Naturaleza",
    image_url: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Jorge Martínez",
    date: "15 noviembre, 2022",
    readTime: "9 min",
    viewCount: 587,
    tags: ["Senderismo", "Rutas", "Montaña", "Deportes"]
  },
  {
    id: 8,
    title: "El chocolate suizo: cata, variedades y fábricas que puedes visitar",
    excerpt: "Una deliciosa guía sobre el chocolate suizo, su historia, las principales marcas y las mejores experiencias para los amantes del cacao.",
    description: "Hablar de Suiza es hablar de chocolate de calidad. Este país ha convertido la elaboración del chocolate en un arte refinado, creando algunas de las marcas más prestigiosas del mundo y desarrollando técnicas que revolucionaron la industria chocolatera mundial.",
    category: "Gastronomía",
    image_url: "https://images.unsplash.com/photo-1511381939415-e44015466834?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sandra Pérez",
    date: "3 octubre, 2022",
    readTime: "6 min",
    viewCount: 512,
    tags: ["Chocolate", "Gastronomía", "Tours", "Degustación"]
  },
  {
    id: 9,
    title: "Los mejores lagos de Suiza para visitar en verano",
    excerpt: "Descubre los lagos más impresionantes de Suiza, perfectos para nadar, practicar deportes acuáticos o simplemente relajarte en sus orillas durante los meses de verano.",
    description: "Suiza cuenta con más de 1.500 lagos, muchos de ellos de origen glaciar, que en verano se convierten en auténticos oasis de frescor y diversión. Con aguas cristalinas que reflejan las montañas circundantes, estos lagos ofrecen innumerables actividades recreativas y paisajes de ensueño.",
    category: "Turismo",
    image_url: "https://images.unsplash.com/photo-1532186651166-49a05d8e8977?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "María González",
    date: "25 julio, 2023",
    readTime: "8 min",
    viewCount: 475,
    tags: ["Lagos", "Verano", "Natación", "Paisajes"]
  },
  {
    id: 10,
    title: "Ginebra: la ciudad internacional con encanto suizo",
    excerpt: "Explora Ginebra, sede de numerosas organizaciones internacionales y una de las ciudades con mejor calidad de vida del mundo, combinando cosmopolitismo y tradición.",
    description: "Ginebra, ubicada en el extremo occidental de Suiza y a orillas del lago Lemán, es una ciudad única que combina el carácter internacional de las Naciones Unidas con el encanto tradicional suizo y una rica herencia cultural e histórica.",
    category: "Ciudades",
    image_url: "https://images.unsplash.com/photo-1549565789-9742c53f6172?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Carlos Rodríguez",
    date: "10 junio, 2023",
    readTime: "7 min",
    viewCount: 423,
    tags: ["Ginebra", "Ciudad", "Internacional", "Lago Lemán"]
  },
  {
    id: 11,
    title: "Consejos para esquiar en Suiza: las mejores estaciones y cuándo ir",
    excerpt: "Todo lo que necesitas saber para planificar unas vacaciones de esquí perfectas en los Alpes Suizos, desde las mejores estaciones hasta los mejores momentos para visitar.",
    description: "Suiza es sinónimo de esquí de primera calidad, con más de 200 estaciones repartidas por los Alpes que ofrecen algunas de las mejores pistas del mundo. Desde lujosos resorts como St. Moritz hasta encantadores pueblos alpinos como Zermatt, el país helvético tiene opciones para todos los niveles y presupuestos.",
    category: "Deportes",
    image_url: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Alberto Suárez",
    date: "15 septiembre, 2023",
    readTime: "9 min",
    viewCount: 389,
    tags: ["Esquí", "Deportes de invierno", "Estaciones", "Nieve"]
  },
  {
    id: 12,
    title: "El Grand Tour of Switzerland: la ruta definitiva por carretera",
    excerpt: "Descubre esta espectacular ruta de 1.600 kilómetros que recorre lo mejor de Suiza, desde lagos y montañas hasta ciudades históricas y pueblos pintorescos.",
    description: "El Grand Tour of Switzerland es una de las rutas panorámicas por carretera más impresionantes de Europa. Este recorrido de 1.600 kilómetros está diseñado para mostrar la extraordinaria diversidad geográfica, cultural y gastronómica de Suiza en un solo viaje.",
    category: "Turismo",
    image_url: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Laura Martín",
    date: "5 agosto, 2023",
    readTime: "10 min",
    viewCount: 342,
    tags: ["Roadtrip", "Rutas", "Conducir", "Paisajes"]
  },
  {
    id: 13,
    title: "Berna: descubriendo la capital medieval de Suiza",
    excerpt: "Guía completa para explorar Berna, la capital de Suiza, con su precioso casco antiguo declarado Patrimonio de la Humanidad por la UNESCO.",
    description: "A menudo eclipsada por ciudades más grandes como Zúrich o Ginebra, Berna es una joya medieval perfectamente conservada que merece una visita detenida. La capital de Suiza sorprende por su arquitectura medieval, sus pintorescas calles con arcadas y su vibrante escena cultural.",
    category: "Ciudades",
    image_url: "https://images.unsplash.com/photo-1588514912908-8f5891714f8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Ana Gómez",
    date: "28 mayo, 2023",
    readTime: "8 min",
    viewCount: 310,
    tags: ["Berna", "Ciudad", "Medieval", "Patrimonio"]
  },
  {
    id: 14,
    title: "Los mejores vinos suizos: regiones vinícolas que debes conocer",
    excerpt: "Descubre el secreto mejor guardado de Suiza: sus excelentes vinos, producidos en pintorescas regiones vinícolas con siglos de tradición.",
    description: "Aunque no es tan conocida internacionalmente como sus vecinos Francia o Italia, Suiza tiene una larga tradición vinícola que se remonta a la época romana. Con casi 15.000 hectáreas de viñedos, muchos de ellos en espectaculares terrazas a orillas de lagos o en laderas montañosas, el país produce vinos de alta calidad que rara vez se exportan.",
    category: "Gastronomía",
    image_url: "https://images.unsplash.com/photo-1566924388930-d6857350318a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Miguel Torres",
    date: "12 abril, 2023",
    readTime: "7 min",
    viewCount: 287,
    tags: ["Vinos", "Gastronomía", "Viñedos", "Degustación"]
  },
  {
    id: 15,
    title: "Lucerna y el Lago de los Cuatro Cantones: historia y naturaleza",
    excerpt: "Explora la ciudad medieval de Lucerna y los espectaculares paisajes del Lago de los Cuatro Cantones, cuna de la Confederación Suiza.",
    description: "Lucerna, con su famoso Puente de la Capilla de madera y sus pintorescas calles medievales, es la puerta de entrada al Lago de los Cuatro Cantones, una zona de extraordinaria belleza natural y profundo significado histórico para Suiza.",
    category: "Historia",
    image_url: "https://images.unsplash.com/photo-1585016326448-428671b934e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Pablo Sánchez",
    date: "20 marzo, 2023",
    readTime: "9 min",
    viewCount: 256,
    tags: ["Lucerna", "Lago", "Historia", "Paisajes"]
  }
];

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Filtrar posts por categoría y búsqueda
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === "Todos" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  // Posts destacados (solo los marcados como featured)
  const featuredPosts = blogPosts.filter(post => post.type === "featured");

  // Últimos posts (los 3 más recientes que no sean featured)
  const latestPosts = blogPosts
    .filter(post => post.type !== "featured")
    .sort((a, b) => new Date(b.date || "").getTime() - new Date(a.date || "").getTime())
    .slice(0, 3);

  // Posts populares (ordenados por vistas)
  const popularPosts = [...blogPosts]
    .sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0))
    .slice(0, 5);

  // Animación para cargar los elementos
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Blog sobre Suiza | Artículos y Consejos | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Blog con los mejores artículos sobre Suiza ✓ Consejos de viaje ✓ Rutas ✓ Gastronomía ✓ Cultura y tradiciones ✓ Guías prácticas para tu viaje" 
        />
        <meta 
          name="keywords" 
          content="blog suiza, artículos suiza, consejos viaje suiza, guías suiza, turismo suiza, alpes suizos, información suiza, lagos suizos, ciudades suizas, montañas suizas, cultura suiza, gastronomía suiza, historia suiza" 
        />
        <meta property="og:title" content="Blog sobre Suiza | Artículos y Consejos | Descubre Suiza" />
        <meta property="og:description" content="Blog con los mejores artículos sobre Suiza ✓ Consejos de viaje ✓ Rutas ✓ Gastronomía ✓ Cultura y tradiciones ✓ Guías prácticas para tu viaje" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/blog" />
        <meta property="og:image" content="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png" />
        <link rel="canonical" href="https://descubresuiza.com/blog" />
      </Helmet>
      
      <Header />
      
      {/* Barra de progreso */}
      <div className="fixed top-16 md:top-[6.25rem] left-0 right-0 z-40">
        <SwissProgressBar />
      </div>
      
      {/* Hero del Blog */}
      <section className="relative bg-red-600 text-white py-20 md:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Paisaje de Suiza" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              className="text-4xl md:text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Descubre Suiza a través de nuestro Blog
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Historias, consejos de viaje, cultura y todo lo que necesitas saber para tu aventura suiza
            </motion.p>
            
            {/* Buscador */}
            <motion.div 
              className="relative max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <input
                type="text"
                placeholder="Buscar artículos, temas, autores..."
                className="w-full px-5 py-3 pr-12 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Buscar en el blog"
              />
              <button 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label="Buscar"
              >
                <Search className="h-5 w-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Posts Destacados */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Artículos Destacados</h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
          >
            {featuredPosts.map((post) => (
              <motion.div key={post.id} variants={itemVariants}>
                <TourCard 
                  tour={post} 
                  blogStyle={true}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Últimos artículos */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Últimos Artículos</h2>
            <Link to="/blog" className="text-red-600 hover:text-red-700 flex items-center text-sm font-medium">
              Ver todos <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
          >
            {latestPosts.map((post) => (
              <motion.div key={post.id} variants={itemVariants}>
                <TourCard 
                  tour={post} 
                  blogStyle={true}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Todos los Posts */}
      <section className="py-12 md:py-16 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-0">Todos los Artículos</h2>
            
            {/* Filtro móvil */}
            <button 
              className="flex items-center md:hidden bg-white px-4 py-2 rounded-full shadow-sm text-gray-700"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            >
              <Filter className="h-4 w-4 mr-2" />
              Filtrar por: {activeCategory}
            </button>
            
            {/* Categorías desktop */}
            <div className="hidden md:flex items-center space-x-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    activeCategory === category 
                      ? 'bg-red-600 text-white' 
                      : 'bg-white text-gray-700 hover:bg-gray-200'
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          {/* Filtros móviles */}
          {mobileFiltersOpen && (
            <div className="md:hidden flex flex-wrap gap-2 mb-6">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category 
                      ? 'bg-red-600 text-white' 
                      : 'bg-white text-gray-700 hover:bg-gray-200'
                  }`}
                  onClick={() => {
                    setActiveCategory(category);
                    setMobileFiltersOpen(false);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
          
          {/* Grid de posts */}
          {filteredPosts.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate={isLoaded ? "visible" : "hidden"}
            >
              {filteredPosts.map((post) => (
                <motion.div key={post.id} variants={itemVariants}>
                  <TourCard 
                    tour={post} 
                    blogStyle={true}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center">
              <h3 className="text-xl font-medium mb-2">No se encontraron artículos</h3>
              <p className="text-gray-600 mb-4">
                No hay artículos que coincidan con tu búsqueda. Intenta con otros términos o categorías.
              </p>
              <Button 
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("Todos");
                }}
                className="bg-red-600 hover:bg-red-700"
              >
                Ver todos los artículos
              </Button>
            </div>
          )}
        </div>
      </section>
      
      {/* Posts populares y categorías */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Posts populares */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Artículos Populares</h2>
              <div className="space-y-6">
                {popularPosts.slice(0, 5).map((post) => (
                  <div key={post.id} className="flex flex-col sm:flex-row bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="sm:w-1/3 h-48 sm:h-auto">
                      <img 
                        src={post.image_url} 
                        alt={post.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:w-2/3 p-4 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center text-xs text-gray-500 mb-2">
                          <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full">
                            {post.category}
                          </span>
                          <span className="mx-2">|</span>
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {post.readTime} lectura
                          </span>
                        </div>
                        <h3 className="font-bold text-lg mb-2 hover:text-red-600 transition-colors">
                          <Link to={`/blog/${post.id}`}>{post.title}</Link>
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500 flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {post.date}
                        </div>
                        <Link
                          to={`/blog/${post.id}`}
                          className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center"
                        >
                          Leer más
                          <ArrowRight className="h-3 w-3 ml-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Categorías y tags */}
            <div>
              <div className="bg-gray-50 rounded-lg p-6 mb-6 shadow-sm">
                <h2 className="text-xl font-bold mb-4">Categorías</h2>
                <div className="space-y-2">
                  {categories.filter(cat => cat !== "Todos").map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className="flex items-center justify-between w-full px-4 py-2 rounded-md hover:bg-gray-100 transition-colors text-left"
                    >
                      <span>{category}</span>
                      <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                        {blogPosts.filter(post => post.category === category).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
                <h2 className="text-xl font-bold mb-4">Etiquetas Populares</h2>
                <div className="flex flex-wrap gap-2">
                  {Array.from(
                    new Set(blogPosts.flatMap(post => post.tags || []))
                  ).slice(0, 15).map((tag, index) => (
                    <button
                      key={index}
                      onClick={() => setSearchTerm(tag)}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-white border border-gray-200 text-gray-700 hover:bg-red-50 hover:border-red-100 hover:text-red-600 transition-colors"
                    >
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Suscripción newsletter */}
      <section className="py-12 md:py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Suscríbete a nuestra newsletter</h2>
            <p className="mb-6">
              Recibe nuestros mejores artículos, consejos de viaje y ofertas exclusivas directamente en tu correo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="w-full px-5 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-300"
                aria-label="Correo electrónico para suscripción"
              />
              <Button className="bg-white text-red-600 hover:bg-gray-100 rounded-full px-6">
                Suscribirme
              </Button>
            </div>
            <p className="text-sm mt-4 text-red-100">
              Respetamos tu privacidad. Puedes darte de baja en cualquier momento.
            </p>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Blog;
