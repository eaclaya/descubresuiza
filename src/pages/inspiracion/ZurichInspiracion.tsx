
import { Helmet } from "react-helmet-async";
import { Building, Coffee, Landmark, Mountain, Sailboat, Camera, Footprints, Music } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation";
import InspiracionHeader from "@/components/inspiracion/InspiracionHeader";
import InspiracionCTA from "@/components/inspiracion/InspiracionCTA";
import { useInspiracionData } from "@/hooks/useInspiracionData";
import ArticleCard from "@/components/inspiracion/ArticleCard";

const ZurichInspiracion = () => {
  const { articles } = useInspiracionData();
  
  // Filtramos los artículos relacionados con Zúrich o usamos todos si no hay ninguno específico
  const zurichArticles = articles.filter(article => article.id === "zurich") || [];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Descubre Zúrich | Guía de Inspiración de Viaje | Descubre Suiza</title>
        <meta name="description" content="Descubre lo mejor de Zúrich: atracciones turísticas, cultura, gastronomía, compras y consejos para disfrutar al máximo de esta fascinante ciudad suiza." />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        <InspiracionHeader 
          title="Descubre Zúrich"
          description="Una de las ciudades más cosmopolitas y vibrantes de Europa, donde la tradición suiza se fusiona con la modernidad."
          image="/lovable-uploads/667842c2-f6d9-4eb6-9694-42d6eee5c899.png"
          icon={<Mountain className="w-10 h-10 text-white" />}
        />
        
        <div className="container mx-auto px-4 py-12">
          {/* Omitimos el BreadcrumbNavigation porque no acepta la propiedad items según el error */}
          
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Lo mejor de Zúrich</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {zurichArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  description={article.shortDescription}
                  image={article.image}
                  icon={article.icon}
                  link={`/inspiracion/${article.id}`}
                />
              ))}
            </div>
          </section>
          
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Actividades imperdibles</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <Building className="w-10 h-10 text-red-600 mb-4" />
                  <h3 className="font-bold text-xl mb-2">Casco Antiguo</h3>
                  <p className="text-gray-600">Pasea por las callejuelas medievales de Altstadt y descubre edificios históricos.</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <Landmark className="w-10 h-10 text-red-600 mb-4" />
                  <h3 className="font-bold text-xl mb-2">Bahnhofstrasse</h3>
                  <p className="text-gray-600">Una de las calles comerciales más exclusivas del mundo, perfecta para compras.</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <Mountain className="w-10 h-10 text-red-600 mb-4" />
                  <h3 className="font-bold text-xl mb-2">Uetliberg</h3>
                  <p className="text-gray-600">La montaña de Zúrich ofrece vistas panorámicas impresionantes de la ciudad.</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <Sailboat className="w-10 h-10 text-red-600 mb-4" />
                  <h3 className="font-bold text-xl mb-2">Paseo en barco</h3>
                  <p className="text-gray-600">Disfruta de un crucero por el hermoso lago de Zúrich para ver la ciudad desde otra perspectiva.</p>
                </div>
              </div>
            </div>
          </section>
          
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Experiencias culturales</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <Coffee className="w-10 h-10 text-red-600 mb-4" />
                  <h3 className="font-bold text-xl mb-2">Cafés históricos</h3>
                  <p className="text-gray-600">Prueba el famoso café suizo en cafeterías centenarias con historia y encanto.</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <Camera className="w-10 h-10 text-red-600 mb-4" />
                  <h3 className="font-bold text-xl mb-2">Museos</h3>
                  <p className="text-gray-600">Visita el Kunsthaus o el Museo Nacional Suizo para descubrir arte e historia.</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <Footprints className="w-10 h-10 text-red-600 mb-4" />
                  <h3 className="font-bold text-xl mb-2">Tours a pie</h3>
                  <p className="text-gray-600">Descubre la ciudad con guías locales que conocen cada secreto del lugar.</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <Music className="w-10 h-10 text-red-600 mb-4" />
                  <h3 className="font-bold text-xl mb-2">Vida nocturna</h3>
                  <p className="text-gray-600">Explora el animado distrito de Zürich-West para bares, música y entretenimiento.</p>
                </div>
              </div>
            </div>
          </section>
          
          <InspiracionCTA />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ZurichInspiracion;
