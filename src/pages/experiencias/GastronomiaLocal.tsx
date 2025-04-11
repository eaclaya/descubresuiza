
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Utensils, 
  ArrowRight, 
  ChevronRight, 
  Apple, 
  UtensilsCrossed,
  MessageSquare,
  Share2
} from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import ExperienciasHeader from "@/components/experiencias/ExperienciasHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";

export default function GastronomiaLocal() {
  const { toast } = useToast();
  
  const handleContactClick = () => {
    toast({
      title: "Solicitud recibida",
      description: "Te contactaremos pronto para organizar tu experiencia gastronómica en Suiza.",
      duration: 3000,
    });
  };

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
  
  const relatedPosts = [
    {
      id: "cultura",
      title: "Tradiciones Culinarias Suizas",
      image: "https://images.unsplash.com/photo-1434620881077-5a6a4d715e4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "ciudades",
      title: "Cafés históricos en ciudades suizas",
      image: "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "paisajes",
      title: "Picnics panorámicos en los Alpes",
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Guía de Gastronomía Suiza: Sabores y experiencias | Blog Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora la gastronomía suiza: fondues, raclettes, chocolates y vinos. Descubre experiencias culinarias auténticas, talleres y degustaciones en Suiza." 
        />
        <meta
          name="keywords"
          content="gastronomía suiza, fondue, raclette, chocolate suizo, quesos suizos, vinos suizos, comida tradicional suiza, experiencias gastronómicas suiza"
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/gastronomia" />
        <meta property="og:title" content="Guía de Gastronomía Suiza: Sabores y experiencias | Blog Descubre Suiza" />
        <meta property="og:description" content="Explora la gastronomía suiza: fondues, raclettes, chocolates y vinos. Descubre experiencias culinarias auténticas, talleres y degustaciones en Suiza." />
        <meta property="og:url" content="https://descubresuiza.com/experiencias/gastronomia" />
        <meta property="og:type" content="article" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-20">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-16">
        <ExperienciasHeader
          title="Gastronomía Suiza: Un viaje a través de sabores auténticos"
          description="Descubre las delicias culinarias que hacen de Suiza un destino gourmet imprescindible para los amantes de la buena mesa."
          image="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Utensils className="h-12 w-12 text-white" />}
          date="15 marzo, 2024"
          readingTime="10 min"
          category="Gastronomía"
          tags={["fondue", "chocolate", "quesos", "vinos"]}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 prose prose-lg max-w-none">
                <p className="lead text-xl text-gray-600">
                  La gastronomía suiza es mucho más que chocolate y queso. Representa una fusión perfecta de influencias alemanas, francesas e italianas, adaptadas a los ingredientes locales y a las tradiciones centenarias de cada región del país.
                </p>
                
                <h2>Un país, cuatro culturas culinarias</h2>
                <p>
                  La diversidad cultural de Suiza se refleja claramente en su gastronomía. En la región germanoparlante, encontramos platos contundentes y sabrosos como el rösti. En la zona francófona, la influencia de la alta cocina francesa aporta sofisticación y técnica. La región italiana incorpora pasta y risottos de gran calidad, mientras que en la zona romanche se conservan recetas ancestrales que han sobrevivido al paso del tiempo.
                </p>
                
                <div className="my-8">
                  <img 
                    src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Mesa con selección de quesos suizos y vino" 
                    className="rounded-lg w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">Selección de quesos suizos acompañados de vino local</p>
                </div>
                
                <p>
                  Lo que hace única a la gastronomía suiza es su compromiso con la calidad y la proximidad. Los ingredientes locales y de temporada son la base de la cocina suiza tradicional, con productos que a menudo provienen de granjas y productores situados a pocos kilómetros de donde se consumen.
                </p>
                
                <h2>Iconos de la cocina suiza</h2>
                <h3>La fondue: más que un plato, una experiencia social</h3>
                <p>
                  La fondue de queso es quizás el plato más emblemático de Suiza. Originaria de las zonas montañosas, donde los quesos duros y el pan constituían alimentos básicos durante los largos inviernos, la fondue se ha convertido en un símbolo nacional. En su versión tradicional, se elabora con una mezcla de quesos Gruyère y Vacherin, vino blanco, ajo y kirsch (aguardiente de cerezas), aunque existen numerosas variantes regionales.
                </p>
                
                <div className="bg-amber-50 p-6 rounded-lg my-8 border-l-4 border-amber-500">
                  <h4 className="font-bold text-amber-800 mb-2">El secreto de una buena fondue</h4>
                  <p className="text-amber-800">
                    Los suizos tienen una regla no escrita: mientras se disfruta de la fondue, solo se debe beber vino blanco seco o té negro caliente. Las bebidas frías, según la tradición, pueden causar que el queso se solidifique en el estómago.
                  </p>
                </div>
                
                <h3>Raclette: tradición alpina en su máxima expresión</h3>
                <p>
                  Originario del cantón del Valais, el raclette consiste en derretir la superficie de una pieza de queso frente al fuego y raspar la porción fundida sobre patatas cocidas, acompañadas de encurtidos y cebolletas. Hoy en día, los modernos aparatos para raclette permiten disfrutar de esta experiencia en casa, pero nada supera la autenticidad de probarla en una cabaña alpina, preparada de forma tradicional.
                </p>
                
                <h3>Rösti: la versatilidad de lo simple</h3>
                <p>
                  Este plato de patatas ralladas y doradas en mantequilla, similar a un gran hash brown, es tan versátil que puede servirse como acompañamiento o como plato principal, a menudo coronado con huevo frito, queso fundido o bacon. Originario de la región de Berna, el rösti se ha convertido en un plato nacional que cada región interpreta a su manera.
                </p>
                
                <div className="my-8">
                  <img 
                    src="https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Elaboración de chocolate artesanal suizo" 
                    className="rounded-lg w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">Maestro chocolatero suizo trabajando en su taller</p>
                </div>
                
                <h3>Chocolate suizo: la perfección dulce</h3>
                <p>
                  La reputación mundial del chocolate suizo no es casualidad. Desde que pioneros como François-Louis Cailler, Philippe Suchard y Rudolf Lindt revolucionaran su producción en el siglo XIX, Suiza ha estado a la vanguardia de la innovación chocolatera. El proceso de conchado, inventado por Lindt, que consiste en agitar el chocolate durante días para obtener una textura sedosa, sigue siendo fundamental en la producción actual.
                </p>
                
                <p>
                  Hoy en día, las visitas a fábricas y talleres de chocolate son experiencias imprescindibles para cualquier visitante. Destinos como la Maison Cailler en Broc o Lindt Home of Chocolate en Kilchberg ofrecen un viaje sensorial a través de la historia y elaboración del chocolate suizo.
                </p>
                
                <h2>Experiencias gastronómicas para el viajero</h2>
                <p>
                  La gastronomía suiza va mucho más allá de simplemente comer en restaurantes. Para el viajero interesado en vivencias auténticas, Suiza ofrece un abanico de actividades que combinan aprendizaje, degustación y contacto con productores locales.
                </p>
                
                <h3>Queserías alpinas: el origen de los sabores</h3>
                <p>
                  Las visitas a queserías alpinas permiten observar el proceso ancestral de elaboración del queso, prácticamente inalterado durante siglos. En lugares como Gruyères o Appenzell, se puede presenciar cómo la leche fresca de vacas alimentadas con hierba alpina se transforma en quesos de fama mundial. Lo más interesante es que muchas de estas queserías siguen utilizando métodos tradicionales, como calderos de cobre calentados al fuego.
                </p>
                
                <h3>Viñedos en terraza: el secreto mejor guardado</h3>
                <p>
                  A pesar de su reducida producción comparada con otros países europeos, los vinos suizos son de una calidad excepcional pero poco conocidos internacionalmente, ya que la mayor parte se consume localmente. La región de Lavaux, declarada Patrimonio de la Humanidad por la UNESCO, ofrece algunas de las vistas vitícolas más espectaculares del mundo, con terrazas que se extienden desde las laderas hasta orillas del lago Lemán.
                </p>
                
                <h3>Mercados locales: el pulso de la gastronomía suiza</h3>
                <p>
                  Para comprender verdaderamente la relación de los suizos con su comida, nada mejor que visitar los mercados semanales que se celebran en prácticamente todas las localidades. En ciudades como Berna o Zúrich, estos mercados son auténticas instituciones donde agricultores y productores locales venden directamente sus productos frescos de temporada.
                </p>
                
                <div className="bg-red-50 p-6 rounded-lg my-8 border-l-4 border-red-500">
                  <h4 className="font-bold text-red-800 mb-2">¿Quieres vivir una experiencia gastronómica personalizada?</h4>
                  <p className="text-red-800 mb-4">
                    En Descubre Suiza podemos organizar tours gastronómicos a medida según tus preferencias específicas, desde rutas de degustación de quesos hasta talleres de elaboración de chocolate o visitas a bodegas exclusivas.
                  </p>
                  <Link to="/contacto" onClick={handleContactClick}>
                    <Button className="bg-red-600 hover:bg-red-700 text-white">
                      Solicitar información
                    </Button>
                  </Link>
                </div>
                
                <h2>El legado sostenible de la gastronomía suiza</h2>
                <p>
                  Mucho antes de que la sostenibilidad se convirtiera en tendencia global, los productores suizos ya practicaban una agricultura respetuosa con el medio ambiente. Las estrictas regulaciones suizas en materia de bienestar animal y uso de pesticidas garantizan productos de la máxima calidad y respeto ambiental.
                </p>
                
                <p>
                  La tradición de la trashumancia alpina, donde el ganado pasa el verano pastando libremente en los prados de alta montaña, no solo produce una leche de calidad excepcional sino que contribuye al mantenimiento de los paisajes alpinos y su biodiversidad.
                </p>
                
                <h2>Conclusión: más que alimentación, una cultura</h2>
                <p>
                  La gastronomía suiza es un reflejo de los valores del país: calidad, tradición e innovación en perfecto equilibrio. Para el viajero culto, explorar la cultura culinaria suiza ofrece una perspectiva única sobre la identidad nacional y las tradiciones locales que han perdurado durante generaciones.
                </p>
                
                <p>
                  Ya sea disfrutando de una fondue mientras contempla los Alpes nevados, degustando chocolate artesanal en un taller centenario, o brindando con un vino local frente al lago Lemán, las experiencias gastronómicas en Suiza quedarán grabadas en su memoria tanto como los paisajes de postal.
                </p>
                
                {/* Social sharing */}
                <div className="border-t border-gray-200 mt-8 pt-6 flex justify-between items-center">
                  <div className="flex space-x-4">
                    <Button variant="ghost" size="sm" onClick={() => toast({ title: "Artículo compartido", description: "Has compartido este artículo en Facebook", duration: 2000 })}>
                      <Share2 className="mr-2 h-4 w-4" /> Compartir
                    </Button>
                  </div>
                  <span className="text-sm text-gray-500">Actualizado: 15 marzo, 2024</span>
                </div>
              </div>
              
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-8">
                {/* CTA Card */}
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-4">¿Te gustaría disfrutar de estas experiencias gastronómicas?</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Podemos organizar para ti experiencias gastronómicas únicas en Suiza: desde talleres de chocolate hasta catas de queso en los Alpes.
                  </p>
                  <Link to="/contacto" onClick={handleContactClick}>
                    <Button className="w-full bg-red-600 hover:bg-red-700">
                      Solicitar información
                    </Button>
                  </Link>
                </Card>
                
                {/* Especialidades */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-lg mb-4">Especialidades imprescindibles</h3>
                  <div className="space-y-4">
                    {specialties.map((specialty, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-12 h-12 overflow-hidden rounded-md">
                          <img 
                            src={specialty.image} 
                            alt={specialty.name} 
                            className="w-full h-full object-cover" 
                          />
                        </div>
                        <div>
                          <h4 className="font-medium">{specialty.name}</h4>
                          <p className="text-sm text-gray-600 line-clamp-2">{specialty.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Related articles */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-4">Artículos relacionados</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((post, index) => (
                      <Link to={`/experiencias/${post.id}`} key={index} className="block group">
                        <div className="flex space-x-3">
                          <div className="flex-shrink-0 w-20 h-20 overflow-hidden rounded-md">
                            <img 
                              src={post.image} 
                              alt={post.title} 
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                            />
                          </div>
                          <div>
                            <h4 className="font-medium group-hover:text-red-600 transition-colors">{post.title}</h4>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
                
                {/* Tags */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-4">Etiquetas</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-white">fondue</Badge>
                    <Badge variant="outline" className="bg-white">raclette</Badge>
                    <Badge variant="outline" className="bg-white">chocolate</Badge>
                    <Badge variant="outline" className="bg-white">queso</Badge>
                    <Badge variant="outline" className="bg-white">vino</Badge>
                    <Badge variant="outline" className="bg-white">gastronomía</Badge>
                    <Badge variant="outline" className="bg-white">cocina suiza</Badge>
                  </div>
                </div>
                
                {/* Quick contact */}
                <div className="bg-red-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <MessageSquare className="h-5 w-5 text-red-600 mr-2" />
                    <h3 className="font-bold text-lg">¿Tienes preguntas?</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    ¿Te gustaría saber más sobre experiencias gastronómicas en Suiza? Contáctanos y responderemos a todas tus dudas.
                  </p>
                  <Link to="/contacto">
                    <Button variant="outline" className="w-full border-red-600 text-red-600 hover:bg-red-50">
                      Contactar ahora
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-amber-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">¿Listo para degustar lo mejor de Suiza?</h2>
              <p className="text-lg opacity-90 mb-8">
                En Descubre Suiza podemos organizar experiencias gastronómicas a medida: desde rutas del queso en los Alpes hasta talleres de chocolate o catas de vino en Lavaux.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contacto">
                  <Button className="bg-white text-amber-600 hover:bg-gray-100 px-6 py-2">
                    Contactar ahora
                  </Button>
                </Link>
                <Link to="/experiencias">
                  <Button variant="outline" className="bg-transparent border-white text-white hover:bg-amber-700 px-6 py-2">
                    Explorar más artículos
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
