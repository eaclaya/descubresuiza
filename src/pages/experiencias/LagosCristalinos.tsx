
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Camera, ArrowRight, ChevronRight, Sailboat, Droplet } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";

export default function LagosCristalinos() {
  const lakes = [
    {
      name: "Lago de Lucerna",
      description: "Rodeado de montañas imponentes y pueblos pintorescos, este lago ofrece una combinación perfecta de naturaleza y cultura.",
      image: "https://images.unsplash.com/photo-1516496636080-14fb876e029d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Lago de Ginebra",
      description: "El lago más grande de Europa occidental, con vistas al Mont Blanc y viñedos en terrazas a sus orillas.",
      image: "https://images.unsplash.com/photo-1549419922-dd9b8f71f1f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Lago Blausee",
      description: "Una pequeña joya de intenso color azul, alimentada por manantiales subterráneos, rodeada de bosques encantados.",
      image: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Lago Oeschinen",
      description: "Un lago alpino de color turquesa, alimentado por glaciares y rodeado de montañas imponentes.",
      image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const activities = [
    "Paseos en barco tradicional con guía privado",
    "Excursiones de kayak y paddle surf en aguas cristalinas",
    "Sesiones fotográficas profesionales al amanecer y atardecer",
    "Picnics gourmet en orillas secretas sólo accesibles por agua",
    "Baño en lagos termales naturales de montaña",
    "Recorridos por pueblos lacustres con arquitectura medieval"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Lagos Cristalinos | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora los lagos más hermosos de Europa con nuestras actividades acuáticas. Disfruta de paseos en barco, kayak y momentos de relajación en entornos naturales." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/lagos" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <section className="relative h-96 md:h-[500px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Lagos Cristalinos de Suiza" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                  <Camera className="h-12 w-12 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Lagos Cristalinos</h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Explora los lagos más hermosos de Europa, perfectos para fotografía, navegación y momentos de relajación absoluta.
              </p>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Aguas Cristalinas en el Corazón de Europa</h2>
              <p className="text-gray-600">
                Suiza alberga algunos de los lagos más limpios y hermosos del mundo. Con sus aguas cristalinas de color turquesa, reflejando las montañas y el cielo, estos lagos ofrecen un espectáculo natural incomparable para los amantes de la fotografía y actividades acuáticas.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1573126617899-41f1dffb196c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Kayak en lago suizo" 
                  className="rounded-xl shadow-lg"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Actividades acuáticas en entornos naturales protegidos</h3>
                <p className="text-gray-600 mb-6">
                  Nuestros programas de actividades en los lagos suizos combinan aventura, relajación y contacto con la naturaleza. Exploramos lagos tanto famosos como escondidos, siempre respetando estos frágiles ecosistemas para que futuras generaciones también puedan disfrutarlos.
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
              <h2 className="text-2xl font-bold mb-6 text-center">Lagos Imprescindibles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {lakes.map((lake, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={lake.image} 
                        alt={lake.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{lake.name}</h3>
                      <p className="text-sm text-gray-600">{lake.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Droplet className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Pureza Incomparable</h3>
                <p className="text-sm text-gray-600">
                  Los lagos suizos son reconocidos por tener algunas de las aguas más limpias y puras del mundo, muchas de calidad potable.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sailboat className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Navegación Tradicional</h3>
                <p className="text-sm text-gray-600">
                  Experimenta la navegación en barcos históricos de vapor que han surcado estas aguas durante más de un siglo.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Fotografía Espectacular</h3>
                <p className="text-sm text-gray-600">
                  Condiciones perfectas para la fotografía con reflejos cristalinos de los Alpes en aguas de colores turquesa y zafiro.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Detalles de nuestras experiencias acuáticas</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                  <h3 className="font-semibold mb-4">Incluido</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Guía local experto
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Equipamiento acuático necesario
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Traslados desde el punto de encuentro
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Refrigerio y bebidas
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Seguro de actividades acuáticas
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
                      Equipo fotográfico
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Cruceros de larga duración no especificados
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
        <section className="py-16 bg-blue-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesCTA />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
