
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { BookOpen, ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SwissProgressBar from "@/components/SwissProgressBar";
import ArticleCard from "@/components/inspiracion/ArticleCard";
import { useInspiracionData } from "@/hooks/useInspiracionData";

const InspiracionViaje = () => {
  const { articles } = useInspiracionData();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Inspiración de Viaje | Descubre Suiza</title>
        <meta name="description" content="Inspírate para tu próximo viaje a Suiza con nuestros artículos, guías y consejos. Descubre destinos increíbles, rutas panorámicas y experiencias únicas." />
        <link rel="canonical" href="https://descubresuiza.com/inspiracion" />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white py-[50px]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Descubre Suiza
              </span>
              <h1 className="text-4xl font-bold text-red-600 mb-4">
                Inspiración de Viaje
              </h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Encuentra inspiración para tu próximo viaje a Suiza con nuestras guías y artículos. Descubre destinos impresionantes, consejos de viaje y experiencias únicas que harán de tu visita una aventura inolvidable.
              </p>
              <div className="mt-8">
                <Button className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2">
                  <Link to="/tours/personalizado" className="flex items-center gap-2">
                    Planifica tu viaje a medida <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {articles.map((article) => (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  description={article.shortDescription}
                  image={article.image}
                  icon={article.icon}
                  link={article.path}
                />
              ))}
            </div>
            
            <div className="mt-20 text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Diseña tu viaje perfecto
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                Después de inspirarte con nuestros artículos, permítenos ayudarte a crear el viaje de tus sueños. Diseñamos tours personalizados que se adaptan perfectamente a tus intereses y necesidades.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                <Link 
                  to="/tours/personalizado"
                  title="Diseña tu viaje personalizado a Suiza"
                >
                  Crear mi viaje personalizado
                </Link>
              </Button>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                  Nuestros tours
                </span>
                <h2 className="text-3xl font-bold mb-6">De la inspiración a la experiencia</h2>
                <p className="text-gray-600 mb-6">
                  Los artículos que compartimos están basados en nuestra experiencia organizando viajes personalizados en Suiza durante años. Convertimos estas ideas en experiencias reales adaptadas a tus preferencias y tiempo disponible.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Tours a medida</h3>
                    <p className="text-sm text-gray-600">
                      Diseñamos cada viaje según tus intereses específicos.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Guías expertos</h3>
                    <p className="text-sm text-gray-600">
                      Conocimiento local para descubrir lo mejor de cada región.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Atención personalizada</h3>
                    <p className="text-sm text-gray-600">
                      Cuidamos cada detalle para ofrecerte una experiencia premium.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Destinos exclusivos</h3>
                    <p className="text-sm text-gray-600">
                      Lugares fuera de las rutas masificadas para experiencias auténticas.
                    </p>
                  </div>
                </div>
                
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                  <Link 
                    to="/tours"
                    title="Explora nuestros tours disponibles en Suiza"
                  >
                    Ver nuestros tours
                  </Link>
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-lg overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1465919292275-c60ba49da6ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Tour en los Alpes Suizos" 
                      title="Descubre la majestuosidad de los Alpes Suizos con nuestros tours"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1531973486364-5fa64260d75b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Experiencia cultural en Suiza" 
                      title="Experiencias culturales auténticas con guías locales"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-lg overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Lagos de Suiza" 
                      title="Tours por los impresionantes lagos suizos"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Senderismo guiado en Suiza" 
                      title="Rutas de senderismo con guías profesionales"
                      className="w-full h-full object-cover" 
                    />
                  </div>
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

export default InspiracionViaje;
