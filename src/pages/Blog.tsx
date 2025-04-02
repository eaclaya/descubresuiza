
import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Search, Calendar, User, Tag, ArrowRight, Filter } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";

// Categorías del blog
const categories = [
  "Todos", "Turismo", "Cultura", "Gastronomía", "Historia", "Naturaleza", "Consejos"
];

// Posts del blog
const blogPosts = [
  {
    id: 1,
    title: "Los 10 paisajes más impresionantes de los Alpes Suizos",
    excerpt: "Descubre los rincones más espectaculares de los Alpes Suizos, desde glaciares majestuosos hasta lagos cristalinos rodeados de montañas.",
    category: "Naturaleza",
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sara López",
    date: "15 mayo, 2023",
    readTime: "7 min",
    tags: ["Alpes", "Montañas", "Paisajes", "Naturaleza"]
  },
  {
    id: 2,
    title: "Guía completa para viajar en tren por Suiza",
    excerpt: "Todo lo que necesitas saber sobre el sistema ferroviario suizo, pases, rutas panorámicas y consejos para aprovechar al máximo tu viaje en tren.",
    category: "Consejos",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Jorge Martínez",
    date: "2 abril, 2023",
    readTime: "9 min",
    tags: ["Transporte", "Trenes", "Swiss Pass", "Rutas"]
  },
  {
    id: 3,
    title: "La fondue suiza: historia, variantes y mejores lugares para probarla",
    excerpt: "Un recorrido por el plato nacional suizo, su origen, las diferentes variantes regionales y los mejores restaurantes para degustarla.",
    category: "Gastronomía",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Álvaro García",
    date: "18 marzo, 2023",
    readTime: "6 min",
    tags: ["Gastronomía", "Fondue", "Restaurantes", "Queso"]
  },
  {
    id: 4,
    title: "Zúrich: qué ver y hacer en 48 horas",
    excerpt: "Guía para aprovechar al máximo un fin de semana en la ciudad más grande de Suiza. Descubre sus rincones, museos y mejores restaurantes.",
    category: "Turismo",
    image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sandra Pérez",
    date: "5 febrero, 2023",
    readTime: "8 min",
    tags: ["Zúrich", "Ciudad", "Fin de semana", "Turismo"]
  },
  {
    id: 5,
    title: "La historia de los relojes suizos: tradición y excelencia",
    excerpt: "Un fascinante recorrido por la historia de la relojería suiza, sus marcas emblemáticas y por qué es sinónimo de calidad en todo el mundo.",
    category: "Historia",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Roger Federer",
    date: "20 enero, 2023",
    readTime: "10 min",
    tags: ["Relojes", "Historia", "Artesanía", "Lujo"]
  },
  {
    id: 6,
    title: "Festivales tradicionales suizos que no te puedes perder",
    excerpt: "Conoce las celebraciones más coloridas y auténticas de Suiza, desde carnavales alpinos hasta fiestas de la vendimia y combates de vacas.",
    category: "Cultura",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sebas Rodríguez",
    date: "7 diciembre, 2022",
    readTime: "7 min",
    tags: ["Festivales", "Tradiciones", "Cultura", "Eventos"]
  },
  {
    id: 7,
    title: "Las mejores rutas de senderismo en Suiza para todos los niveles",
    excerpt: "Desde paseos familiares hasta desafiantes travesías alpinas, descubre las mejores rutas de senderismo en el paraíso de los excursionistas.",
    category: "Naturaleza",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Jorge Martínez",
    date: "15 noviembre, 2022",
    readTime: "9 min",
    tags: ["Senderismo", "Rutas", "Montaña", "Deportes"]
  },
  {
    id: 8,
    title: "El chocolate suizo: cata, variedades y fábricas que puedes visitar",
    excerpt: "Una deliciosa guía sobre el chocolate suizo, su historia, las principales marcas y las mejores experiencias para los amantes del cacao.",
    category: "Gastronomía",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sandra Pérez",
    date: "3 octubre, 2022",
    readTime: "6 min",
    tags: ["Chocolate", "Gastronomía", "Tours", "Degustación"]
  }
];

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filtrar posts por categoría y búsqueda
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === "Todos" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  // Posts destacados (los primeros 3)
  const featuredPosts = blogPosts.slice(0, 3);
  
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
          content="blog suiza, artículos suiza, consejos viaje suiza, guías suiza, turismo suiza, alpes suizos, información suiza" 
        />
        <meta property="og:title" content="Blog sobre Suiza | Artículos y Consejos | Descubre Suiza" />
        <meta property="og:description" content="Blog con los mejores artículos sobre Suiza ✓ Consejos de viaje ✓ Rutas ✓ Gastronomía ✓ Cultura y tradiciones ✓ Guías prácticas para tu viaje" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/blog" />
        <meta property="og:image" content="/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png" />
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Descubre Suiza a través de nuestro Blog</h1>
            <p className="text-lg md:text-xl mb-8">
              Historias, consejos de viaje, cultura y todo lo que necesitas saber para tu aventura suiza
            </p>
            
            {/* Buscador */}
            <div className="relative max-w-xl mx-auto">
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
            </div>
          </div>
        </div>
      </section>
      
      {/* Posts Destacados */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Artículos Destacados</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="mx-2">|</span>
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 hover:text-red-600 transition-colors">
                    <Link to={`/blog/${post.id}`}>{post.title}</Link>
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="h-4 w-4 mr-1" />
                      <span>{post.author}</span>
                    </div>
                    <span className="text-sm text-gray-500">{post.readTime} lectura</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
            <div className="hidden md:flex items-center space-x-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="mx-2">|</span>
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 hover:text-red-600 transition-colors">
                      <Link to={`/blog/${post.id}`}>{post.title}</Link>
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.map((tag, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full flex items-center">
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="h-4 w-4 mr-1" />
                        <span>{post.author}</span>
                      </div>
                      <Link 
                        to={`/blog/${post.id}`}
                        className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center"
                      >
                        Leer más 
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
