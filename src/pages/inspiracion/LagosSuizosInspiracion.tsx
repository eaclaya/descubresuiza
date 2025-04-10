
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Boat, ArrowRight, ChevronRight, Sailboat, Camera } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import InspiracionCTA from "@/components/inspiracion/InspiracionCTA";
import InspiracionHeader from "@/components/inspiracion/InspiracionHeader";

export default function LagosSuizosInspiracion() {
  const lakes = [
    {
      title: "Lago de Lucerna",
      description: "Un escenario de cuento de hadas rodeado de montañas, con pueblos pintorescos y una rica historia.",
      image: "https://images.unsplash.com/photo-1516496636080-14fb876e029d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Lago de Ginebra",
      description: "El lago más grande de Europa occidental, con elegantes ciudades ribereñas y viñedos escalonados.",
      image: "https://images.unsplash.com/photo-1549419922-dd9b8f71f1f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Lago Oeschinen",
      description: "Una joya alpina de color turquesa escondida entre montañas y alimentada por glaciares.",
      image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Lago Maggiore",
      description: "Un paraíso subtropical compartido con Italia, con islas pintorescas y vegetación mediterránea.",
      image: "https://images.unsplash.com/photo-1605108993246-6569da1f7324?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
  ];

  const activities = [
    "Cruceros panorámicos en barcos históricos de vapor",
    "Baños en playas naturales de aguas cristalinas",
    "Paseos en kayak y paddle surf entre paisajes de postal",
    "Excursiones fotográficas para capturar reflejos perfectos",
    "Picnics junto al agua en rincones tranquilos",
    "Senderismo por rutas costeras con vistas panorámicas"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Lagos Suizos | Inspiración de Viaje | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre los lagos más hermosos de Suiza, con sus aguas cristalinas y paisajes de ensueño. Guía completa para explorar y disfrutar de estos paraísos naturales." 
        />
        <link rel="canonical" href="https://descubresuiza.com/inspiracion/lagos" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32">
        <InspiracionHeader 
          title="Lagos Suizos" 
          description="Un viaje por los espectaculares lagos de Suiza, auténticas joyas de aguas cristalinas rodeadas de paisajes alpinos."
          image="https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Boat className="h-12 w-12 text-white" />}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold mb-6">Tesoros azules en el corazón de Europa</h2>
              <p className="text-gray-600 mb-6">
                Los lagos suizos son mucho más que simples masas de agua; son verdaderas obras maestras naturales que añaden un elemento mágico al ya impresionante paisaje alpino. Con sus aguas excepcionalmente limpias que reflejan las montañas circundantes como espejos perfectos, estos lagos son escenarios de belleza incomparable que han cautivado a visitantes durante siglos.
              </p>
              <p className="text-gray-600">
                Cada lago suizo tiene su propia personalidad y atractivos únicos: algunos son bulliciosos centros de actividad, otros permanecen como santuarios tranquilos de naturaleza pura. Lo que todos comparten es una belleza serena que invita a la contemplación y al disfrute pausado de sus orillas.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1573126617899-41f1dffb196c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Kayak en lago suizo" 
                  className="rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Experiencias lacustres inolvidables</h3>
                <p className="text-gray-600 mb-6">
                  Los lagos suizos no son solo para ser admirados desde la distancia; invitan a ser vividos y experimentados de mil maneras diferentes. Desde actividades acuáticas hasta momentos de relajación contemplativa, estos entornos naturales ofrecen opciones para todos los gustos y edades.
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
              <h2 className="text-2xl font-bold mb-6 text-center">Lagos imprescindibles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {lakes.map((lake, index) => (
                  <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={lake.image} 
                        alt={lake.title} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{lake.title}</h3>
                      <p className="text-sm text-gray-600">{lake.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sailboat className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Navegación histórica</h3>
                <p className="text-sm text-gray-600">
                  Muchos lagos suizos cuentan con flotas históricas de barcos de vapor del siglo XIX que siguen funcionando, ofreciendo una experiencia nostálgica.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChevronRight className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Puente entre culturas</h3>
                <p className="text-sm text-gray-600">
                  Varios lagos conectan diferentes regiones lingüísticas de Suiza, permitiendo experimentar cambios culturales fascinantes en distancias cortas.
                </p>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Paraíso fotográfico</h3>
                <p className="text-sm text-gray-600">
                  Los lagos suizos ofrecen condiciones fotográficas perfectas, especialmente al amanecer y atardecer cuando la luz crea efectos mágicos en el agua.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-xl mb-16">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl font-bold mb-4 text-center">Datos curiosos sobre los lagos suizos</h3>
                <ul className="space-y-4 mt-6">
                  <li className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                    <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Suiza cuenta con más de 1.500 lagos que cubren aproximadamente el 4% de su territorio nacional.</span>
                  </li>
                  <li className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                    <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>El Lago Lemán (Ginebra) almacena suficiente agua como para abastecer a toda Suiza durante 75 años.</span>
                  </li>
                  <li className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                    <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>El lago de Zúrich es tan limpio que en algunos lugares su agua es potable sin tratamiento.</span>
                  </li>
                  <li className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                    <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>El pequeño lago Bachalpsee, en la región de Jungfrau, es conocido como "el espejo azul" por sus perfectos reflejos.</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-6 text-center">Las mejores épocas para visitar los lagos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                  <h4 className="font-semibold mb-3">Verano (junio - agosto)</h4>
                  <p className="text-gray-600 mb-4">
                    La temporada ideal para actividades acuáticas y baños. Los lagos alcanzan temperaturas agradables para nadar, especialmente en julio. Es también cuando operan todos los servicios turísticos y hay más opciones de cruceros y eventos.
                  </p>
                  <div className="text-sm text-gray-500">
                    Temperatura media del agua: 20-24°C
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                  <h4 className="font-semibold mb-3">Otoño (septiembre - octubre)</h4>
                  <p className="text-gray-600 mb-4">
                    Un secreto bien guardado para visitar los lagos. Menos turistas, precios más bajos y colores espectaculares en los bosques circundantes. El agua aún mantiene una temperatura aceptable en septiembre.
                  </p>
                  <div className="text-sm text-gray-500">
                    Temperatura media del agua: 15-19°C
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl mb-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Descubre los lagos suizos con nosotros</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Te ofrecemos tours privados y personalizados para explorar los lagos más hermosos de Suiza. Ya sea en un tour de un día o en una experiencia más prolongada, te llevaremos a rincones perfectos donde podrás disfrutar de estas maravillas naturales lejos de las multitudes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Link to="/tours/alpes" className="flex items-center gap-2">
                    Tour por los lagos alpinos <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button className="bg-white text-red-600 border border-red-600 hover:bg-red-50">
                  <Link to="/tours/personalizado" className="flex items-center gap-2">
                    Diseñar mi experiencia lacustre <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <InspiracionCTA destination="los Lagos Suizos" />
      
      <Footer />
    </div>
  );
}
