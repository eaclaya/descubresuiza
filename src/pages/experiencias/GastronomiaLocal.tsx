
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
      description: "El plato nacional suizo por excelencia. Disfruta de esta experiencia social y deliciosa en auténticos restaurantes tradicionales.",
      image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Raclette",
      description: "Una experiencia gastronómica única donde el queso se derrite y se sirve con papas y encurtidos.",
      image: "https://images.unsplash.com/photo-1612200019346-35a06d3b6209?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Chocolates artesanales",
      description: "Visita las mejores chocolaterías de Suiza y participa en talleres de elaboración de pralinés y trufas.",
      image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Rutas del vino",
      description: "Explora los pintorescos viñedos suizos en regiones como Lavaux y degusta vinos locales con productores.",
      image: "https://images.unsplash.com/photo-1552010099-5dc86fcfaa38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const experiences = [
    "Visitas guiadas a queserías en los Alpes para ver la elaboración artesanal",
    "Talleres interactivos con maestros chocolateros en Zurich",
    "Degustaciones de vinos en terrazas con vistas panorámicas a los viñedos",
    "Clases de cocina suiza con chefs locales reconocidos",
    "Visitas a mercados locales para descubrir productos frescos regionales",
    "Tours gastronómicos por restaurantes emblemáticos de varias ciudades"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Gastronomía Local | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre las delicias culinarias de Suiza con nuestras recomendaciones. Fondue, raclette, chocolates, vinos y más en los mejores lugares gastronómicos del país." 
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
                Una experiencia culinaria a través de sabores auténticos suizos que podrás descubrir en tu visita.
              </p>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Descubre la Gastronomía Suiza</h2>
              <p className="text-gray-600">
                Suiza ofrece una riqueza gastronómica que combina influencias alemanas, francesas e italianas. Te presentamos algunas de las experiencias culinarias que puedes incluir en tu viaje para disfrutar de los sabores auténticos de este maravilloso país.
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
                <h3 className="text-2xl font-bold mb-4">Actividades gastronómicas recomendadas</h3>
                <p className="text-gray-600 mb-6">
                  En tu visita a Suiza, no puedes perderte estas experiencias culinarias que te permitirán conocer a fondo la tradición gastronómica del país. Si estás interesado en incluirlas en tu itinerario, podemos ayudarte a organizar un tour personalizado.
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
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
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
                  La cocina suiza se basa en ingredientes locales y de temporada. Los agricultores y productores suizos siguen métodos tradicionales y sostenibles, priorizando la calidad sobre la cantidad. Descubre estos sabores auténticos en los mercados locales y pequeños productores.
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
                  Suiza combina recetas centenarias con innovación culinaria, siendo uno de los países con mayor concentración de restaurantes de alta cocina. Desde auténticos restaurantes de montaña hasta establecimientos con estrellas Michelin, la oferta gastronómica satisface todos los gustos.
                </p>
              </div>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-4">¿Quieres una experiencia gastronómica personalizada?</h3>
                <p className="text-gray-700 mb-6">
                  En Descubre Suiza podemos organizar tours gastronómicos a medida según tus preferencias. Ya sea una cena especial, una ruta de degustación o un taller culinario, nos encargamos de todos los detalles para que tu experiencia sea inolvidable.
                </p>
                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3">
                  <Link to="/contacto" className="text-white">Consultar opciones</Link>
                </Button>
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
