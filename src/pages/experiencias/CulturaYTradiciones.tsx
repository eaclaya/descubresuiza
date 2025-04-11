
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, ArrowRight, ChevronRight, Music, Flag, Calendar } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import ExperienciasHeader from "@/components/experiencias/ExperienciasHeader";

export default function CulturaYTradiciones() {
  const traditions = [
    {
      name: "Alpabzug / Desalpe",
      description: "Festival tradicional cuando los ganaderos bajan su ganado de los pastos alpinos para el invierno, con desfiles coloridos y celebraciones.",
      image: "https://images.unsplash.com/photo-1600001531566-25586d6316fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Fasnacht de Basilea",
      description: "El carnaval más grande de Suiza, con tres días de desfiles de máscaras, música tradicional y celebraciones que comienzan a las 4 de la mañana.",
      image: "https://images.unsplash.com/photo-1551274165-523d49ca955a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Yodeling",
      description: "Forma tradicional de canto que resonaba entre los valles alpinos como forma de comunicación, hoy preservado como patrimonio cultural.",
      image: "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Lucha Suiza (Schwingen)",
      description: "Deporte nacional donde los luchadores se enfrentan en un círculo de aserrín, siguiendo tradiciones centenarias de respeto y honor.",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const experiences = [
    "Participación activa en festivales locales tradicionales",
    "Talleres de fabricación de queso alpino con maestros queseros",
    "Visitas a talleres de relojería tradicional con demostraciones",
    "Clases de yodeling y música alpina con instrumentos tradicionales",
    "Asistencia a eventos de danzas folclóricas con trajes tradicionales",
    "Visitas guiadas a granjas alpinas en funcionamiento"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Cultura y Tradiciones | Experiencias | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre las fascinantes tradiciones suizas: festivales, música tradicional, fabricación de queso y relojes, eventos culturales auténticos y mucho más." 
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/cultura" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-20">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-16">
        <ExperienciasHeader 
          title="Cultura y Tradiciones" 
          description="Descubre las fascinantes tradiciones suizas, desde la fabricación de relojes hasta festivales folclóricos centenarios."
          image="https://images.unsplash.com/photo-1434620881077-5a6a4d715e4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Users className="h-12 w-12 text-white" />}
          hideBreadcrumbs={true}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">La Esencia Cultural de Suiza</h2>
              <p className="text-gray-600">
                Suiza mantiene vivo un rico tapiz de tradiciones que se han transmitido de generación en generación. Lejos de ser simplemente exhibiciones para turistas, estas tradiciones siguen formando parte integral de la vida cotidiana suiza. Te invitamos a descubrir y participar en estas expresiones culturales auténticas.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1476108621677-3c620901b5e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Festival tradicional suizo" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Experiencias culturales inmersivas</h3>
                <p className="text-gray-600 mb-6">
                  No nos limitamos a mostrarte las tradiciones suizas, te invitamos a vivirlas. Nuestras experiencias culturales te permiten participar activamente en tradiciones centenarias guiado por auténticos artesanos, músicos y expertos locales que comparten su pasión y conocimiento.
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
              <h2 className="text-2xl font-bold mb-6 text-center">Tradiciones Imperdibles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {traditions.map((tradition, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={tradition.image} 
                        alt={tradition.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{tradition.name}</h3>
                      <p className="text-sm text-gray-600">{tradition.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Music className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Música y Danza</h3>
                </div>
                <p className="text-gray-600">
                  El yodeling, el cuerno alpino y las danzas tradicionales no son solo representaciones folclóricas, sino expresiones culturales vivas que se practican regularmente en las comunidades suizas, especialmente en regiones rurales y montañosas.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Flag className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Festivales y Celebraciones</h3>
                </div>
                <p className="text-gray-600">
                  El calendario suizo está repleto de festivales tradicionales que marcan las estaciones y celebran la historia local. Desde el Carnaval de Basilea hasta la fiesta nacional del 1 de agosto, cada región tiene sus propias celebraciones únicas.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Tradiciones Estacionales</h3>
                </div>
                <p className="text-gray-600">
                  Las tradiciones suizas siguen el ritmo de las estaciones: el desalpe en otoño, las mascaradas de invierno, las celebraciones de primavera y los festivales de verano en la montaña. Cada época del año ofrece experiencias culturales diferentes.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">El calendario tradicional suizo</h2>
              <div className="grid grid-cols-1 gap-4 mb-12">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Invierno (Diciembre - Marzo)</h3>
                  <p className="text-gray-600 mb-4">
                    Las tradiciones invernales incluyen la celebración de San Nicolás, los mercados navideños, el carnaval de Basilea (Fasnacht) en febrero/marzo y las ceremonias de Silvesterklausen en Appenzell para marcar el Año Nuevo según el antiguo calendario.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/appenzell">Visitar Appenzell</Link>
                    </Button>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Primavera y Verano (Abril - Agosto)</h3>
                  <p className="text-gray-600 mb-4">
                    La temporada incluye la subida del ganado a los pastos alpinos (Alpaufzug), festivales de primavera como Sechseläuten en Zúrich, y la celebración del Día Nacional Suizo (1 de agosto) con hogueras, desfiles y fuegos artificiales en todo el país.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/zurich">Visitar Zúrich</Link>
                    </Button>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <h3 className="font-semibold mb-4">Otoño (Septiembre - Noviembre)</h3>
                  <p className="text-gray-600 mb-4">
                    El famoso Desalpe (Alpabzug) marca el descenso del ganado de los pastos alpinos, decorado con flores y grandes cencerros. También se celebran festivales de vendimia en regiones vinícolas y mercados de otoño con productos locales de temporada.
                  </p>
                  <div className="flex justify-end">
                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      <Link to="/tours/personalizado">Tour personalizado</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">¿Interesado en vivir las auténticas tradiciones suizas?</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Planificamos tu visita para que coincida con festivales tradicionales y eventos culturales. También organizamos encuentros con artesanos locales y experiencias participativas que te conectan con la verdadera esencia cultural de Suiza.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Link to="/contacto" className="flex items-center gap-2">
                  Consultar disponibilidad <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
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
