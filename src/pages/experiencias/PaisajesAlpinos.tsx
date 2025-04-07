
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mountain, ArrowRight, ChevronRight } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";

export default function PaisajesAlpinos() {
  const locations = [
    {
      name: "Zermatt y el Matterhorn",
      description: "La icónica montaña en forma de pirámide ofrece uno de los paisajes más emblemáticos de los Alpes.",
      image: "https://images.unsplash.com/photo-1565108880991-e2d5f3a2a7a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Jungfraujoch",
      description: "Conocido como el 'Techo de Europa', ofrece vistas panorámicas impresionantes desde más de 3.400 metros.",
      image: "https://images.unsplash.com/photo-1528140359459-3331965652c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Valle de Lauterbrunnen",
      description: "Un valle glacial con 72 cascadas, incluyendo la famosa cascada Staubbach de casi 300 metros.",
      image: "https://images.unsplash.com/photo-1569861623089-fdf4cd7a0506?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Lago de los Cuatro Cantones",
      description: "Rodeado de montañas imponentes, este lago ofrece paisajes alpinos combinados con aguas cristalinas.",
      image: "https://images.unsplash.com/photo-1594017789755-7d9475f11dd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const activities = [
    "Excursiones guiadas con guías locales expertos",
    "Sesiones fotográficas en puntos panorámicos exclusivos",
    "Avistamiento de fauna alpina (marmotas, íbices, águilas)",
    "Picnics gourmet en miradores panorámicos",
    "Visitas a glaciares y formaciones geológicas únicas",
    "Experiencias de amanecer y atardecer en las cumbres"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Paisajes Alpinos | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora los majestuosos paisajes alpinos de Suiza con nuestras excursiones guiadas. Montañas, glaciares y vistas panorámicas inolvidables." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/paisajes" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <section className="relative h-96 md:h-[500px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Paisajes Alpinos de Suiza" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                  <Mountain className="h-12 w-12 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Paisajes Alpinos</h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Majestuosos Alpes suizos con picos nevados, glaciares impresionantes y vistas panorámicas que te dejarán sin aliento.
              </p>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Una Experiencia Inolvidable en las Alturas</h2>
              <p className="text-gray-600">
                Suiza es conocida mundialmente por sus impresionantes paisajes alpinos. Nuestras experiencias te llevan a los lugares más espectaculares de los Alpes suizos, donde podrás disfrutar de vistas panorámicas, aire puro y la majestuosidad de la naturaleza en su estado más puro.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1531210483974-4f8c1f33fd35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Excursión en los Alpes suizos" 
                  className="rounded-xl shadow-lg"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Excursiones guiadas a más de 3.000 metros de altitud</h3>
                <p className="text-gray-600 mb-6">
                  Nuestras excursiones te llevan a altitudes que superan los 3.000 metros sobre el nivel del mar, donde podrás experimentar la verdadera grandeza de los Alpes suizos. Acompañado por guías expertos y equipamiento profesional, descubrirás lugares de ensueño en completa seguridad.
                </p>
                <ul className="space-y-3">
                  {activities.map((activity, index) => (
                    <li key={index} className="flex items-start">
                      <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 mb-16">
              <h2 className="text-2xl font-bold mb-6 text-center">Destinos Principales</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {locations.map((location, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={location.image} 
                        alt={location.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{location.name}</h3>
                      <p className="text-sm text-gray-600">{location.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">¿Qué incluyen nuestras experiencias?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                  <h3 className="font-semibold mb-4">Incluido</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Guía experto en montaña
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Transporte desde el punto de encuentro
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Equipo de seguridad necesario
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Refrigerio y bebidas
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Seguro de actividades
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                  <h3 className="font-semibold mb-4">No incluido</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Comida principal (excepto picnics programados)
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Equipamiento personal específico
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Billetes de teleféricos no especificados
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
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesCTA />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
