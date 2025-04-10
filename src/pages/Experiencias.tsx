
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronRight, Calendar, User, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import SwissProgressBar from "@/components/SwissProgressBar";

const Experiencias = () => {
  const blogPosts = [
    {
      id: "paisajes-alpinos",
      title: "Los paisajes alpinos más impresionantes de Suiza",
      excerpt: "Descubre los miradores naturales más espectaculares de los Alpes suizos y los mejores momentos para visitarlos.",
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      date: "10 Mar 2025",
      author: "María Sánchez",
      category: "Naturaleza",
      link: "/experiencias/paisajes"
    },
    {
      id: "lagos-cristalinos",
      title: "Los 5 lagos más hermosos de Suiza que debes visitar",
      excerpt: "Te presentamos una selección de los lagos suizos más espectaculares y las actividades que puedes realizar en ellos.",
      image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      date: "25 Feb 2025",
      author: "Carlos Ruiz",
      category: "Actividades",
      link: "/experiencias/lagos"
    },
    {
      id: "trenes-panoramicos",
      title: "Viajando en los trenes panorámicos de Suiza",
      excerpt: "Guía completa sobre los recorridos en tren más espectaculares de Suiza y consejos para aprovechar al máximo la experiencia.",
      image: "https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      date: "15 Feb 2025",
      author: "Laura Gómez",
      category: "Transporte",
      link: "/experiencias/trenes"
    },
    {
      id: "gastronomia-local",
      title: "Sabores de Suiza: Guía gastronómica esencial",
      excerpt: "Descubre los platos típicos suizos más deliciosos y dónde degustarlos durante tu viaje por el país alpino.",
      image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      date: "5 Feb 2025",
      author: "Pedro Alonso",
      category: "Gastronomía",
      link: "/experiencias/gastronomia"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Blog de Experiencias Suizas | Descubre Suiza</title>
        <meta name="description" content="Conoce las mejores experiencias en Suiza a través de nuestro blog. Paisajes, gastronomía, actividades y consejos para tu viaje a Suiza." />
        <link rel="canonical" href="https://descubresuiza.com/experiencias" />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Nuestro Blog
              </span>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Blog de Experiencias Suizas
              </h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Artículos sobre los mejores lugares, actividades y consejos para que tu visita a Suiza sea inolvidable.
              </p>
            </div>
            
            {/* Featured Post */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md mb-12">
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-3 h-64 md:h-full overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1492119884860-63772f175a02?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                    alt="Experiencias en Suiza" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-2 p-6 md:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center mb-4">
                      <span className="bg-red-100 text-red-600 text-xs font-semibold px-2.5 py-0.5 rounded">Destacado</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">10 experiencias imprescindibles que debes vivir en tu visita a Suiza</h2>
                    <p className="text-gray-600 mb-6">
                      Te presentamos una selección de las experiencias más destacadas que harán de tu viaje a Suiza algo inolvidable, desde impresionantes vistas de los Alpes hasta la mejor gastronomía local.
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>15 Mar 2025</span>
                      <span className="mx-2">•</span>
                      <User className="h-4 w-4 mr-1" />
                      <span>Ana López</span>
                    </div>
                    <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                      <Link to="/blog/10-experiencias">Leer artículo</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <Tag className="h-4 w-4 text-red-600 mr-1" />
                      <span className="text-xs text-red-600 font-medium">{post.category}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-3.5 w-3.5 mr-1" />
                        <span>{post.date}</span>
                      </div>
                      <Button variant="link" className="p-0 h-auto text-red-600">
                        <Link to={post.link} className="flex items-center">
                          Leer más <ChevronRight className="h-4 w-4 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Tours CTA */}
            <div className="mt-16 bg-red-600 text-white rounded-xl p-8 md:p-10">
              <div className="grid md:grid-cols-5 gap-8 items-center">
                <div className="md:col-span-3">
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Listo para vivir tu propia experiencia suiza?</h2>
                  <p className="text-white/90 text-lg mb-6">
                    Deja de leer sobre experiencias y comienza a vivirlas. Nuestros tours personalizados te llevarán a los lugares más impresionantes de Suiza con guías expertos que conocen cada rincón.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                      <Link to="/tours" className="flex items-center">
                        Ver todos los tours <ChevronRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700">
                      <Link to="/tours/personalizado">Tour personalizado</Link>
                    </Button>
                  </div>
                </div>
                <div className="md:col-span-2 hidden md:block">
                  <div className="rounded-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Tours en Suiza" 
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Newsletter Signup */}
            <div className="mt-16 bg-gray-50 rounded-xl p-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl font-bold mb-4">Recibe nuevos artículos en tu correo</h2>
                <p className="text-gray-600 mb-6">
                  Suscríbete a nuestro boletín para recibir los mejores consejos de viaje, noticias sobre Suiza y ofertas exclusivas.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                  <input 
                    type="email" 
                    placeholder="Tu email" 
                    className="flex-1 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                  />
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    Suscribirme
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

export default Experiencias;
