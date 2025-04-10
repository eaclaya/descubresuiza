
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Train, ArrowRight, ChevronRight, Mountain, Camera, Calendar } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import InspiracionCTA from "@/components/inspiracion/InspiracionCTA";
import InspiracionHeader from "@/components/inspiracion/InspiracionHeader";

export default function TrenesPanoramicosInspiracion() {
  const trains = [
    {
      title: "Glacier Express",
      description: "El 'tren más lento del mundo' conecta St. Moritz y Zermatt en un viaje de 8 horas a través de 291 puentes y 91 túneles.",
      image: "https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Bernina Express",
      description: "Un espectacular recorrido Patrimonio de la UNESCO que atraviesa los Alpes hasta Italia, con el paso ferroviario más alto de Europa.",
      image: "https://images.unsplash.com/photo-1536323760109-ca8c07450053?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "GoldenPass Line",
      description: "Une Lucerna con Montreux atravesando tres regiones diferentes de Suiza, con vagones panorámicos para vistas de 360 grados.",
      image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a7fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Gotthard Panorama Express",
      description: "Combina un crucero en barco a vapor con un viaje en tren histórico a través del legendario paso de San Gotardo.",
      image: "https://images.unsplash.com/photo-1501594852399-c0ed38b74a37?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const tips = [
    "Reserva tus asientos con antelación, especialmente en temporada alta",
    "Elige siempre asientos del lado correcto según la ruta para las mejores vistas",
    "Considera viajar en temporada baja para disfrutar de vagones menos concurridos",
    "Lleva contigo una cámara con batería extra y tarjetas de memoria de sobra",
    "No olvides tus gafas de sol, especialmente en rutas con mucha nieve",
    "Descarga la app de los ferrocarriles suizos para información en tiempo real"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Trenes Panorámicos | Inspiración de Viaje | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora Suiza a bordo de sus legendarios trenes panorámicos. Descubre rutas espectaculares, paisajes impresionantes y consejos para una experiencia ferroviaria inolvidable." 
        />
        <link rel="canonical" href="https://descubresuiza.com/inspiracion/trenes" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        <InspiracionHeader 
          title="Trenes Panorámicos" 
          description="Viaja a través de los paisajes más espectaculares de Suiza a bordo de sus legendarios trenes panorámicos, una experiencia única en el mundo."
          image="https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Train className="h-12 w-12 text-white" />}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold mb-6">Viajes sobre raíles que enamoran</h2>
              <p className="text-gray-600 mb-6">
                En un mundo donde viajar se ha convertido a menudo en una carrera contra el reloj, los trenes panorámicos suizos representan una refrescante invitación a redescubrir el placer del camino. No son simples medios de transporte, sino experiencias en sí mismas que transforman el trayecto en el verdadero destino.
              </p>
              <p className="text-gray-600">
                Con sus vagones especialmente diseñados con enormes ventanales panorámicos, estos trenes legendarios atraviesan algunos de los paisajes más espectaculares del planeta: profundos valles, puentes vertiginosos, pasos de montaña imposibles y pequeños pueblos de postal, todo mientras disfrutas del legendario confort y puntualidad suiza.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1572244236056-863c585cc15e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Interior de tren panorámico suizo" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Una tradición de ingeniería e innovación</h3>
                <p className="text-gray-600 mb-6">
                  Los ferrocarriles suizos son mucho más que simples trenes; son el resultado de más de 150 años de audacia ingenieril y precisión helvética. Atravesando montañas aparentemente infranqueables, estos trenes han conectado valles aislados y comunidades remotas, convirtiendo lo imposible en accesible.
                </p>
                <p className="text-gray-600">
                  Hoy, estas maravillas de la ingeniería se han transformado en atracciones turísticas de clase mundial que permiten a los visitantes disfrutar cómodamente de paisajes que de otro modo serían inaccesibles, todo mientras se preserva la autenticidad y belleza natural del entorno alpino.
                </p>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 mb-16">
              <h2 className="text-2xl font-bold mb-6 text-center">Trenes panorámicos legendarios</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trains.map((train, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={train.image} 
                        alt={train.title} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{train.title}</h3>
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
                  <h3 className="font-semibold">Hazañas de ingeniería</h3>
                </div>
                <p className="text-gray-600">
                  Muchas de estas rutas ferroviarias son proezas técnicas impresionantes que desafiaron lo imposible. La línea del Albula-Bernina incluye 55 túneles y 196 puentes, mientras que el ferrocarril de cremallera más empinado del mundo en el Monte Pilatus supera pendientes de hasta el 48%. Estos logros ingenieriles, muchos construidos hace más de un siglo, siguen asombrando a ingenieros modernos.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
                    <Camera className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Paraíso fotográfico</h3>
                </div>
                <p className="text-gray-600">
                  Para los amantes de la fotografía, estos trenes ofrecen oportunidades únicas. Muchos vagones panorámicos están especialmente diseñados con ventanas que reducen los reflejos o que se pueden abrir parcialmente para fotografías sin obstrucciones. Las rutas atraviesan paisajes que cambian constantemente, desde prados alpinos a glaciares eternos, pasando por lagos cristalinos y bosques frondosos.
                </p>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-6 text-center">Consejos para aprovechar al máximo tu experiencia</h3>
              <ul className="space-y-4 mb-12">
                {tips.map((tip, index) => (
                  <li key={index} className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                    <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-r from-red-50 to-amber-50 p-8 rounded-xl mb-16">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl font-bold mb-4 text-center">¿Cuál es el mejor momento para viajar?</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-center mb-3">
                      <Calendar className="h-5 w-5 text-amber-600 mr-2" />
                      <h4 className="font-semibold">Primavera</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Paisajes verdes vibrantes con flores alpinas y menos turistas. La nieve aún corona las cumbres, creando contrastes fotogénicos.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-center mb-3">
                      <Calendar className="h-5 w-5 text-red-600 mr-2" />
                      <h4 className="font-semibold">Otoño</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Colores espectaculares en los bosques, luz dorada perfecta para fotografía y vagones menos concurridos que en verano.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-center mb-3">
                      <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                      <h4 className="font-semibold">Invierno</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Paisajes nevados de cuento de hadas y la magia de atravesar valles cubiertos de nieve desde el calor del vagón panorámico.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-center">El Swiss Travel Pass: Tu mejor aliado</h3>
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mb-12">
                <p className="text-gray-600 mb-4">
                  Si planeas realizar varios viajes en trenes panorámicos, el Swiss Travel Pass puede ser una excelente inversión. Este pase ofrece:
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-gray-700">
                    <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                    Viajes ilimitados en la red de transporte público suizo
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                    Entrada gratuita a más de 500 museos
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                    Descuentos en la mayoría de ferrocarriles de montaña
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="bg-green-100 text-green-600 p-1 rounded-full mr-2">✓</span>
                    Validez de 3, 4, 8 o 15 días consecutivos
                  </li>
                </ul>
                <p className="text-sm text-gray-500">
                  Nota: Para la mayoría de trenes panorámicos es necesario pagar un suplemento de reserva de asiento además del Swiss Travel Pass.
                </p>
              </div>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Vive la experiencia de los trenes panorámicos con nosotros</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Te ofrecemos paquetes personalizados para disfrutar de los mejores trenes panorámicos de Suiza sin preocupaciones. Nos encargamos de todas las reservas, te aseguramos los mejores asientos y complementamos la experiencia con actividades y alojamientos seleccionados.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Link to="/tours/personalizado" className="flex items-center gap-2">
                    Diseñar mi viaje en tren <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button className="bg-white text-red-600 border border-red-600 hover:bg-red-50">
                  <Link to="/contacto" className="flex items-center gap-2">
                    Consultar opciones disponibles <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <InspiracionCTA destination="los Trenes Panorámicos" />
      
      <Footer />
    </div>
  );
}
