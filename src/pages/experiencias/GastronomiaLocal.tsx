
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Utensils, ArrowRight, ChevronRight, Apple, UtensilsCrossed } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";

export default function GastronomiaLocal() {
  const specialties = [
    {
      name: "Fondue de queso",
      description: "El plato nacional suizo por excelencia, una mezcla de quesos servida caliente para compartir.",
      image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Raclette",
      description: "Queso derretido servido con papas, pepinillos y cebollitas, tradicional de la región alpina.",
      image: "https://images.unsplash.com/photo-1612200019346-35a06d3b6209?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Chocolates artesanales",
      description: "Desde pralinés hasta trufas, Suiza ofrece algunos de los mejores chocolates del mundo.",
      image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Rösti",
      description: "Plato de patatas ralladas y doradas, similar a una tortilla de patatas crujiente.",
      image: "https://images.unsplash.com/photo-1636169565137-e27c3cbf967d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const experiences = [
    "Degustaciones guiadas de quesos en queserías alpinas",
    "Talleres de elaboración de chocolate con maestros chocolateros",
    "Cenas en restaurantes con estrellas Michelin de cocina suiza contemporánea",
    "Visitas a viñedos y bodegas en terrazas con degustación de vinos",
    "Elaboración y cata de fondue tradicional con familias locales",
    "Tours de mercados locales con cocineros profesionales"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Gastronomía Local | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Degusta la exquisita gastronomía suiza con nuestras experiencias culinarias. Quesos, chocolates, vinos y más con guías expertos y productores locales." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/gastronomia" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <section className="relative h-96 md:h-[500px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Gastronomía Suiza" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                  <Utensils className="h-12 w-12 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Gastronomía Local</h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Deléitate con fondues, raclettes, chocolates artesanales y otros manjares de la exquisita cocina suiza.
              </p>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Un Festín para los Sentidos</h2>
              <p className="text-gray-600">
                La gastronomía suiza es mucho más que queso y chocolate. Es una rica fusión de influencias alemanas, francesas e italianas, adaptadas a cada región y utilizando ingredientes locales de la más alta calidad. Nuestras experiencias gastronómicas te permiten descubrir estos sabores auténticos directamente de sus fuentes.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Degustación de quesos suizos" 
                  className="rounded-xl shadow-lg"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Experiencias culinarias auténticas</h3>
                <p className="text-gray-600 mb-6">
                  Nuestras experiencias culinarias te permiten no solo probar la gastronomía local, sino adentrarte en su historia y tradiciones. Acompañado por expertos gastronómicos y productores locales, descubrirás los secretos y técnicas detrás de cada plato emblemático.
                </p>
                <ul className="space-y-3">
                  {experiences.map((experience, index) => (
                    <li key={index} className="flex items-start">
                      <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                      <span>{experience}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 mb-16">
              <h2 className="text-2xl font-bold mb-6 text-center">Especialidades Suizas Imprescindibles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {specialties.map((specialty, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={specialty.image} 
                        alt={specialty.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{specialty.name}</h3>
                      <p className="text-sm text-gray-600">{specialty.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Apple className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Productos de Proximidad</h3>
                </div>
                <p className="text-gray-600">
                  La cocina suiza se basa en ingredientes locales y de temporada. Los agricultores y productores suizos siguen métodos tradicionales y sostenibles, priorizando la calidad sobre la cantidad. Esto se refleja en el sabor excepcional de cada producto, desde lácteos hasta frutas y carnes.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <UtensilsCrossed className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Tradición e Innovación</h3>
                </div>
                <p className="text-gray-600">
                  Mientras se mantienen fieles a sus recetas centenarias, los chefs suizos también están a la vanguardia de la innovación culinaria. Suiza cuenta con uno de los mayores índices de restaurantes con estrellas Michelin per cápita del mundo.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Detalles de nuestras experiencias gastronómicas</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                  <h3 className="font-semibold mb-4">Incluido</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Todas las degustaciones programadas
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Guía gastronómico especializado
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Traslados entre ubicaciones
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Recetario de cocina suiza
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Una selección de productos para llevar
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                  <h3 className="font-semibold mb-4">No incluido</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Bebidas alcohólicas adicionales
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Compras personales de productos
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Cenas adicionales no especificadas
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Gastos personales
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Propinas (opcionales)
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-amber-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesCTA />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
