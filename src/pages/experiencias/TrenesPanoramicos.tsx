
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Train, ArrowRight, ChevronRight, Mountain, Camera } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";

export default function TrenesPanoramicos() {
  const trains = [
    {
      name: "Glacier Express",
      description: "El tren panorámico más famoso que conecta St. Moritz con Zermatt en un viaje de 8 horas a través de 291 puentes y 91 túneles.",
      image: "https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Bernina Express",
      description: "Un recorrido espectacular a través del Paso Bernina, declarado Patrimonio de la Humanidad, con vistas increíbles a glaciares y lagos alpinos.",
      image: "https://images.unsplash.com/photo-1536323760109-ca8c07450053?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "GoldenPass Line",
      description: "Conecta Lucerna con Montreux atravesando la Suiza tradicional, con vagones panorámicos que ofrecen vistas de 360 grados.",
      image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a7fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Gotthard Panorama Express",
      description: "Una combinación de barco y tren histórico que recorre la ruta del legendario túnel de San Gotardo, con impresionantes paisajes alpinos.",
      image: "https://images.unsplash.com/photo-1501594852399-c0ed38b74a37?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const features = [
    "Ventanas panorámicas completas para vistas inigualables",
    "Servicio de guía personal en español",
    "Gastronomía suiza regional servida a bordo",
    "Reserva de asientos preferentes con las mejores vistas",
    "Información histórica y cultural durante el recorrido",
    "Paradas fotográficas en puntos panorámicos exclusivos"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Trenes Panorámicos | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Viaja en los famosos trenes panorámicos suizos con nuestras experiencias exclusivas. Glacier Express, Bernina Express y mucho más con servicio premium." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/trenes" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <section className="relative h-96 md:h-[500px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Trenes Panorámicos de Suiza" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                  <Train className="h-12 w-12 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Trenes Panorámicos</h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Viaja en los famosos trenes suizos que recorren rutas espectaculares entre montañas, valles y cascadas.
              </p>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Una Experiencia Ferroviaria Inigualable</h2>
              <p className="text-gray-600">
                Los trenes panorámicos de Suiza son reconocidos mundialmente como una de las experiencias de viaje más espectaculares. A través de rutas cuidadosamente planificadas y vagones especialmente diseñados con amplias ventanas, podrás disfrutar de paisajes alpinos de ensueño mientras viajas con todo el confort.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1572244236056-863c585cc15e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Interior de tren panorámico suizo" 
                  className="rounded-xl shadow-lg"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Viaje de primera clase con vistas panorámicas</h3>
                <p className="text-gray-600 mb-6">
                  Nuestras experiencias en trenes panorámicos incluyen reservas en clase Premium, con asientos estratégicamente ubicados para disfrutar de las mejores vistas. Acompañado por nuestros guías expertos, no solo disfrutarás del paisaje, sino que comprenderás la historia y la cultura de cada región que atraviesas.
                </p>
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 mb-16">
              <h2 className="text-2xl font-bold mb-6 text-center">Trenes Panorámicos Principales</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trains.map((train, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={train.image} 
                        alt={train.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{train.name}</h3>
                      <p className="text-sm text-gray-600">{train.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Mountain className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Rutas Espectaculares</h3>
                </div>
                <p className="text-gray-600">
                  Los trenes panorámicos suizos atraviesan algunos de los paisajes más impresionantes de Europa, cruzando pasos de montaña, bordeando lagos cristalinos y atravesando pueblos tradicionales. Cada ruta ha sido cuidadosamente diseñada para maximizar la experiencia visual.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Camera className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Oportunidades Fotográficas</h3>
                </div>
                <p className="text-gray-600">
                  Los trenes realizan paradas estratégicas en miradores y puntos panorámicos, permitiéndote capturar fotografías espectaculares. Muchos vagones están diseñados con ventanas que se pueden abrir para fotografías sin reflejos.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Detalles de nuestras experiencias ferroviarias</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                  <h3 className="font-semibold mb-4">Incluido</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Billetes de tren en clase panorámica
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Reserva de asientos preferentes
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Guía acompañante en español
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Una comida a bordo (según ruta)
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                      Traslados desde/hacia el hotel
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
                      Otras comidas no especificadas
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="bg-red-100 text-red-600 p-1 rounded-full mr-2">×</span>
                      Actividades opcionales en paradas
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
