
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
      description: "La icónica montaña en forma de pirámide ofrece uno de los paisajes más emblemáticos de los Alpes suizos.",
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
    "Excursiones en teleférico a impresionantes miradores panorámicos",
    "Senderismo en rutas alpinas de diferentes niveles de dificultad",
    "Paseos en barco por lagos alpinos rodeados de montañas",
    "Observación de flora y fauna silvestre (marmotas, íbices, águilas)",
    "Fotografía paisajística en puntos emblemáticos",
    "Experiencias de montaña con guías alpinos profesionales"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Paisajes Alpinos | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre los majestuosos paisajes alpinos de Suiza. Información sobre los mejores lugares para disfrutar de montañas, glaciares y vistas panorámicas inolvidables." 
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
                Descubre las maravillas naturales de los Alpes suizos: picos nevados, glaciares y vistas panorámicas incomparables.
              </p>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Los Espectaculares Alpes Suizos</h2>
              <p className="text-gray-600">
                Los Alpes suizos son uno de los tesoros naturales más impresionantes de Europa. Con sus majestuosos picos nevados, glaciares milenarios y valles verdes, ofrecen paisajes de ensueño para los amantes de la naturaleza. Te presentamos algunos de los lugares más destacados que puedes incluir en tu visita.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1531210483974-4f8c1f33fd35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Excursión en los Alpes suizos" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Actividades recomendadas en la región alpina</h3>
                <p className="text-gray-600 mb-6">
                  Los Alpes suizos ofrecen infinitas posibilidades para disfrutar de la naturaleza en cualquier época del año. Si estás planeando tu visita y quieres vivir estas experiencias, podemos diseñar un itinerario personalizado incluyendo estos destinos.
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
              <h2 className="text-2xl font-bold mb-6 text-center">Destinos Alpinos Imprescindibles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {locations.map((location, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={location.image} 
                        alt={location.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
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
            
            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-xl mb-16">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-4">La naturaleza alpina según las estaciones</h3>
                <p className="text-gray-700 mb-8">
                  Cada estación del año transforma los Alpes, ofreciendo experiencias completamente diferentes. La primavera trae prados floridos, el verano revela senderos de montaña, el otoño pinta los bosques de colores cálidos, y el invierno cubre los paisajes con un manto blanco.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">Primavera</h4>
                    <p className="text-sm">Floración alpina y cascadas abundantes por el deshielo.</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">Verano</h4>
                    <p className="text-sm">Ideal para senderismo y actividades al aire libre.</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">Otoño</h4>
                    <p className="text-sm">Bosques coloridos y menos turistas en los destinos populares.</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold mb-2">Invierno</h4>
                    <p className="text-sm">Paisajes nevados mágicos y actividades invernales.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-4">¿Quieres explorar los Alpes suizos?</h3>
                <p className="text-gray-700 mb-6">
                  En Descubre Suiza podemos organizar tours a medida que incluyan las mejores experiencias alpinas. Podemos ayudarte a planificar tu viaje para que puedas disfrutar de estos paisajes de ensueño según tus preferencias y tiempo disponible.
                </p>
                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3">
                  <Link to="/contacto" className="text-white">Consultar opciones</Link>
                </Button>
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
