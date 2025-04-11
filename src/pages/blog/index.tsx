
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Search, 
  Tag, 
  Clock, 
  MessageSquare,
  ChevronRight,
  ArrowRight,
  Mountain,
  Camera,
  Train,
  Utensils,
  Snowflake,
  Building,
  Users,
  Map
} from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";

const Blog = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [email, setEmail] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Suscripción realizada",
      description: "Gracias por suscribirte a nuestro blog de experiencias suizas.",
      duration: 5000,
    });
    setEmail("");
  };
  
  const blogPosts = [
    {
      id: "paisajes",
      title: "Paisajes Alpinos",
      description: "Majestuosos Alpes suizos con picos nevados, glaciares impresionantes y vistas panorámicas que te dejarán sin aliento.",
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <Mountain className="w-6 h-6" />,
      date: "12 abril, 2023",
      readingTime: "8 min",
      category: "Naturaleza",
      tags: ["montañas", "senderismo", "paisajes", "alpes"]
    },
    {
      id: "lagos",
      title: "Lagos Cristalinos",
      description: "Explora los lagos más hermosos de Europa, perfectos para fotografía, navegación y momentos de relajación absoluta.",
      image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <Camera className="w-6 h-6" />,
      date: "28 mayo, 2023",
      readingTime: "6 min",
      category: "Naturaleza",
      tags: ["lagos", "fotografía", "paseos en barco"]
    },
    {
      id: "trenes",
      title: "Trenes Panorámicos",
      description: "Viaja en los famosos trenes suizos que recorren rutas espectaculares entre montañas, valles y cascadas.",
      image: "https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <Train className="w-6 h-6" />,
      date: "15 junio, 2023",
      readingTime: "10 min",
      category: "Transporte",
      tags: ["trenes", "vistas", "glacier express", "bernina express"]
    },
    {
      id: "gastronomia",
      title: "Gastronomía Local",
      description: "Deléitate con fondues, raclettes, chocolates artesanales y otros manjares de la exquisita cocina suiza.",
      image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <Utensils className="w-6 h-6" />,
      date: "3 julio, 2023",
      readingTime: "7 min",
      category: "Gastronomía",
      tags: ["fondue", "chocolate", "quesos", "comida tradicional"]
    },
    {
      id: "invierno",
      title: "Deportes de Invierno",
      description: "Esquí, snowboard y trineos en algunas de las mejores estaciones de esquí del mundo con nieve garantizada.",
      image: "https://images.unsplash.com/photo-1551867633-194f125bddfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <Snowflake className="w-6 h-6" />,
      date: "10 septiembre, 2023",
      readingTime: "9 min",
      category: "Deportes",
      tags: ["esquí", "snowboard", "invierno", "estaciones de esquí"]
    },
    {
      id: "ciudades",
      title: "Ciudades Históricas",
      description: "Visita ciudades como Zúrich, Ginebra, Berna y Lucerna con su rica historia, arquitectura y cultura.",
      image: "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <Building className="w-6 h-6" />,
      date: "22 octubre, 2023",
      readingTime: "11 min",
      category: "Cultural",
      tags: ["ciudades", "historia", "arquitectura", "cultura"]
    },
    {
      id: "cultura",
      title: "Cultura y Tradiciones",
      description: "Descubre las fascinantes tradiciones suizas, desde la fabricación de relojes hasta festivales folclóricos.",
      image: "https://images.unsplash.com/photo-1434620881077-5a6a4d715e4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <Users className="w-6 h-6" />,
      date: "15 noviembre, 2023",
      readingTime: "8 min",
      category: "Cultural",
      tags: ["tradiciones", "festivales", "artesanía", "relojes"]
    },
    {
      id: "senderismo",
      title: "Rutas de Senderismo",
      description: "Más de 65.000 km de senderos señalizados a través de paisajes impresionantes para todos los niveles.",
      image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      icon: <Map className="w-6 h-6" />,
      date: "5 diciembre, 2023",
      readingTime: "9 min",
      category: "Naturaleza",
      tags: ["senderismo", "rutas", "montaña", "naturaleza"]
    }
  ];

  // Extraer todas las categorías únicas
  const categories = [...new Set(blogPosts.map(post => post.category))];

  // Filtramos los posts según el término de búsqueda y la categoría seleccionada
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = activeTab === "all" || post.category.toLowerCase() === activeTab.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Blog de Experiencias en Suiza | Descubre Suiza</title>
        <meta name="description" content="Explora nuestro blog de experiencias en Suiza con artículos sobre paisajes alpinos, gastronomía local, trenes panorámicos, deportes de invierno y más." />
        <meta name="keywords" content="blog suiza, experiencias suizas, turismo suiza, viajes suiza, alpes suizos, lagos suizos, gastronomía suiza" />
        <link rel="canonical" href="https://descubresuiza.com/blog" />
        <meta property="og:title" content="Blog de Experiencias en Suiza | Descubre Suiza" />
        <meta property="og:description" content="Explora nuestro blog de experiencias en Suiza con artículos sobre paisajes alpinos, gastronomía local, trenes panorámicos, deportes de invierno y más." />
        <meta property="og:url" content="https://descubresuiza.com/blog" />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-10">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Blog de Viaje
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">
                Experiencias Inolvidables en Suiza
              </h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Descubre la esencia de Suiza a través de nuestros artículos. Te compartimos experiencias auténticas, consejos locales y secretos para vivir el país alpino como nunca antes.
              </p>
            </div>
            
            {/* Search Box */}
            <div className="max-w-2xl mx-auto mb-12">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input 
                  type="text" 
                  placeholder="Buscar experiencias, lugares o actividades..." 
                  className="pl-10 py-6 rounded-full border-gray-300 focus:ring-red-500 focus:border-red-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
            
            {/* Featured Post */}
            <div className="mb-16">
              <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-72 md:h-full">
                    <img 
                      src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
                      alt="Paisajes Alpinos en Suiza" 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent md:hidden"></div>
                    <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600 text-white">Destacado</Badge>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>5 abril, 2024</span>
                      <span className="mx-2">•</span>
                      <Clock className="h-4 w-4 mr-1" />
                      <span>12 min de lectura</span>
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Descubriendo los secretos de los Alpes suizos</h2>
                    <p className="text-gray-600 mb-6">
                      Las montañas suizas esconden tesoros que pocos conocen. Te guiamos por rutas poco transitadas, lagos escondidos y panorámicas que te dejarán sin aliento en una experiencia auténtica lejos del turismo masivo.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <Badge variant="outline" className="bg-gray-50">montañas</Badge>
                      <Badge variant="outline" className="bg-gray-50">alpes</Badge>
                      <Badge variant="outline" className="bg-gray-50">naturaleza</Badge>
                      <Badge variant="outline" className="bg-gray-50">secretos</Badge>
                    </div>
                    <Link to="/blog/paisajes" className="inline-block">
                      <Button className="bg-red-600 hover:bg-red-700">
                        Leer artículo completo
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Blog Posts Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between mb-10">
              <h2 className="text-3xl font-bold mb-4 md:mb-0">Últimos artículos</h2>
              
              <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full md:w-auto">
                <TabsList className="bg-gray-100">
                  <TabsTrigger value="all">Todos</TabsTrigger>
                  {categories.map((category) => (
                    <TabsTrigger key={category} value={category.toLowerCase()}>{category}</TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsContent value="all" className="mt-0">
                {filteredPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
                      <Link to={`/blog/${post.id}`} key={post.id} className="group">
                        <article className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                          <div className="relative h-56 overflow-hidden">
                            <img 
                              src={post.image} 
                              alt={post.title} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                            <Badge className="absolute top-4 left-4 bg-white/80 text-gray-800">
                              {post.category}
                            </Badge>
                          </div>
                          <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-center text-sm text-gray-500 mb-3">
                              <Calendar className="h-4 w-4 mr-1" />
                              <span>{post.date}</span>
                              <span className="mx-2">•</span>
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{post.readingTime} de lectura</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-red-600 transition-colors">{post.title}</h3>
                            <p className="text-gray-600 mb-4 flex-1">{post.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {post.tags.slice(0, 3).map((tag) => (
                                <Badge key={tag} variant="outline" className="bg-gray-50">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 mr-2">
                                  {post.icon}
                                </div>
                                <span className="text-sm font-medium">Descubre Suiza</span>
                              </div>
                              <span className="text-red-600 text-sm font-medium flex items-center">
                                Leer más <ArrowRight className="ml-1 h-3 w-3" />
                              </span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <h3 className="text-xl font-medium mb-2">No se encontraron resultados</h3>
                    <p className="text-gray-600 mb-4">Intenta con otros términos de búsqueda</p>
                    <Button variant="outline" onClick={() => setSearchTerm("")}>
                      Ver todos los artículos
                    </Button>
                  </div>
                )}
              </TabsContent>
              
              {categories.map((category) => (
                <TabsContent key={category} value={category.toLowerCase()} className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts
                      .filter(post => post.category === category)
                      .map((post) => (
                        <Link to={`/blog/${post.id}`} key={post.id} className="group">
                          <article className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                            <div className="relative h-56 overflow-hidden">
                              <img 
                                src={post.image} 
                                alt={post.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                              />
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                              <div className="flex items-center text-sm text-gray-500 mb-3">
                                <Calendar className="h-4 w-4 mr-1" />
                                <span>{post.date}</span>
                                <span className="mx-2">•</span>
                                <Clock className="h-4 w-4 mr-1" />
                                <span>{post.readingTime} de lectura</span>
                              </div>
                              <h3 className="text-xl font-bold mb-3 group-hover:text-red-600 transition-colors">{post.title}</h3>
                              <p className="text-gray-600 mb-4 flex-1">{post.description}</p>
                              <div className="flex flex-wrap gap-2 mb-4">
                                {post.tags.slice(0, 3).map((tag) => (
                                  <Badge key={tag} variant="outline" className="bg-gray-50">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-red-600 text-sm font-medium flex items-center">
                                  Leer más <ArrowRight className="ml-1 h-3 w-3" />
                                </span>
                              </div>
                            </div>
                          </article>
                        </Link>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
            
            {/* Newsletter Sign Up */}
            <div className="mt-20 bg-red-50 rounded-xl p-8">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-3">¿Te gustan nuestros artículos?</h3>
                <p className="text-gray-600 mb-6">
                  Suscríbete a nuestro newsletter y recibe contenido exclusivo sobre Suiza,
                  consejos de viaje y ofertas especiales directamente en tu correo.
                </p>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Tu correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1"
                  />
                  <Button type="submit" className="bg-red-600 hover:bg-red-700">
                    Suscribirme
                  </Button>
                </form>
                <p className="text-xs text-gray-500 mt-3">
                  Respetamos tu privacidad. Nunca compartiremos tus datos con terceros.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Blog;
