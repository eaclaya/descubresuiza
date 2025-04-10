
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building, ArrowRight, ChevronRight, Clock, Coffee, Map, Camera } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import InspiracionCTA from "@/components/inspiracion/InspiracionCTA";
import InspiracionHeader from "@/components/inspiracion/InspiracionHeader";

export default function ZurichInspiracion() {
  const highlights = [
    {
      title: "Bahnhofstrasse",
      description: "Una de las calles comerciales más exclusivas del mundo, ideal para ir de compras y admirar la arquitectura.",
      image: "https://images.unsplash.com/photo-1626263020636-f990a235e19c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Altstadt (Ciudad Vieja)",
      description: "El casco antiguo medieval con calles adoquinadas, iglesias históricas y edificios pintorescos llenos de encanto.",
      image: "https://images.unsplash.com/photo-1573044855348-868d87a0ce0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Lago de Zúrich",
      description: "Un precioso lago alpino con paseos junto al agua, cruceros panorámicos y vistas impresionantes a las montañas.",
      image: "https://images.unsplash.com/photo-1637338661478-b1f99902b184?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Kunsthaus",
      description: "Uno de los museos de arte más importantes de Europa, con obras desde la Edad Media hasta el arte contemporáneo.",
      image: "https://images.unsplash.com/photo-1516450137517-162bfbeb8dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const tips = [
    "Adquiere el Zürich Card para transporte público ilimitado y acceso a museos",
    "Visita los barrios emergentes como Zürich-West para descubrir su lado más trendy",
    "Prueba los chocolates artesanales de Confiserie Sprüngli o Läderach",
    "Disfruta de las vistas panorámicas desde la torre de la Grossmünster",
    "Relájate en los baños termales urbanos de Thermalbad & Spa Zürich",
    "Explora las pintorescas callejuelas de Niederdorf, llenas de cafés y tiendas",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Descubre Zúrich | Inspiración de Viaje | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Guía completa de Zúrich: qué ver, lugares imprescindibles, experiencias culturales y gastronómicas. Todo lo que necesitas saber para planificar tu visita a la ciudad suiza." 
        />
        <link rel="canonical" href="https://descubresuiza.com/inspiracion/zurich" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        <InspiracionHeader 
          title="Descubre Zúrich" 
          description="Una fascinante mezcla de historia, cultura y modernidad en la ciudad más grande y cosmopolita de Suiza."
          image="https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Building className="h-12 w-12 text-white" />}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold mb-6">La joya urbana de Suiza</h2>
              <p className="text-gray-600 mb-6">
                Zúrich es mucho más que el centro financiero de Suiza. Esta vibrante ciudad combina a la perfección su rico patrimonio histórico con un espíritu innovador y cosmopolita, ofreciendo una experiencia urbana de primer nivel rodeada de un entorno natural incomparable.
              </p>
              <p className="text-gray-600">
                Situada a orillas de su precioso lago y con los Alpes como telón de fondo, Zúrich cautiva a visitantes de todo el mundo con su excelente calidad de vida, su escena cultural dinámica y su perfecta combinación de tradición e innovación.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1661784809199-f23cebb15456?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Vista panorámica de Zúrich" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">¿Por qué visitar Zúrich?</h3>
                <p className="text-gray-600 mb-6">
                  Zúrich ofrece una experiencia urbana única que combina la eficiencia suiza con un ambiente relajado e internacional. Es una ciudad a escala humana, donde puedes disfrutar de experiencias culturales de primer nivel, gastronomía exquisita y compras exclusivas, todo a poca distancia caminando o con un excelente transporte público.
                </p>
                <p className="text-gray-600">
                  A diferencia de otras grandes capitales europeas, Zúrich mantiene un ritmo más tranquilo que permite disfrutar de cada rincón sin prisas. Además, su ubicación estratégica la convierte en la base perfecta para explorar otras zonas de Suiza gracias a sus excelentes conexiones ferroviarias.
                </p>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 mb-16">
              <h2 className="text-2xl font-bold mb-6 text-center">Lugares imprescindibles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {highlights.map((spot, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={spot.image} 
                        alt={spot.title} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{spot.title}</h3>
                      <p className="text-sm text-gray-600">{spot.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Cuándo visitar</h3>
                </div>
                <p className="text-gray-600">
                  Zúrich es hermosa en cualquier época del año, pero para disfrutar de su lago y terrazas, los meses de mayo a septiembre son ideales. En diciembre, sus mercados navideños crean un ambiente mágico. Para evitar las multitudes turísticas, considera visitar en abril-mayo o septiembre-octubre, cuando el clima es agradable y hay menos visitantes.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Coffee className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Gastronomía local</h3>
                </div>
                <p className="text-gray-600">
                  La escena gastronómica de Zúrich es diversa y sofisticada. No dejes de probar el Zürcher Geschnetzeltes (ternera en salsa cremosa con champiñones), los Luxemburgerli (macarons suizos) de Sprüngli, o tomar un café en el histórico Café Odeon, frecuentado en su día por Einstein y Lenin. Los modernos food halls como Markthalle im Viadukt ofrecen una excelente selección de cocina local e internacional.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto mb-12">
              <h3 className="text-2xl font-bold mb-6 text-center">Consejos para viajeros</h3>
              <ul className="space-y-4">
                {tips.map((tip, index) => (
                  <li key={index} className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                    <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-16 text-center">
              <h3 className="text-2xl font-bold mb-4">Explora Zúrich con un tour personalizado</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Descubre los secretos de Zúrich con guías locales que conocen cada rincón de la ciudad. Diseñamos tours privados adaptados a tus intereses, ya sea historia, arquitectura, gastronomía o cultura, para que disfrutes de una experiencia auténtica y memorable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Link to="/tours/zurich" className="flex items-center gap-2">
                    Tour por Zúrich <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button className="bg-white text-red-600 border border-red-600 hover:bg-red-50">
                  <Link to="/tours/personalizado" className="flex items-center gap-2">
                    Diseñar tour a medida <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Map className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Excursiones desde Zúrich</h3>
                <p className="text-sm text-gray-600">
                  Zúrich es una base perfecta para explorar Suiza. Las cataratas del Rin, Lucerna y el monte Titlis son excursiones populares de un día.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Puntos fotográficos</h3>
                <p className="text-sm text-gray-600">
                  Las mejores vistas las encontrarás desde Lindenhof, el mirador Polyterrasse y en los paseos junto al lago al atardecer.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coffee className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Vida nocturna</h3>
                <p className="text-sm text-gray-600">
                  Desde bares tradicionales hasta clubes modernos, Zürich ofrece opciones para todos los gustos, especialmente en Langstrasse.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl font-bold mb-4">¿Listo para descubrir Zúrich?</h3>
              <p className="text-gray-600 mb-8">
                Déjanos ayudarte a diseñar tu experiencia perfecta en Zúrich. Desde tours históricos hasta experiencias gastronómicas o compras exclusivas, adaptamos cada detalle a tus preferencias.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <Link to="/tours/personalizado" className="flex items-center gap-2">
                  Planificar mi visita a Zúrich <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <InspiracionCTA destination="Zúrich" />
      
      <Footer />
    </div>
  );
}
