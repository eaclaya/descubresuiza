
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Mountain, 
  ArrowRight, 
  ChevronRight, 
  MessageSquare, 
  Share2, 
  Bookmark, 
  ThumbsUp 
} from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import ExperienciasHeader from "@/components/experiencias/ExperienciasHeader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

export default function PaisajesAlpinos() {
  const { toast } = useToast();
  const [commentName, setCommentName] = useState("");
  const [commentEmail, setCommentEmail] = useState("");
  const [commentContent, setCommentContent] = useState("");
  
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Comentario recibido",
      description: "Gracias por tu comentario. Será revisado antes de publicarse.",
      duration: 5000,
    });
    setCommentName("");
    setCommentEmail("");
    setCommentContent("");
  };
  
  const handleShare = (platform: string) => {
    toast({
      title: `Compartir en ${platform}`,
      description: "Funcionalidad de compartir implementada",
      duration: 3000,
    });
  };
  
  const handleContactClick = () => {
    toast({
      title: "¡Excelente elección!",
      description: "Te ayudaremos a crear una experiencia personalizada en los Alpes suizos.",
      duration: 3000,
    });
  };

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
  
  const relatedPosts = [
    {
      id: "lagos",
      title: "Lagos Cristalinos de Suiza",
      image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "Explora los lagos más hermosos de Europa con aguas cristalinas y paisajes impresionantes."
    },
    {
      id: "senderismo",
      title: "Las Mejores Rutas de Senderismo",
      image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "Descubre los senderos más impresionantes de los Alpes suizos para todos los niveles."
    },
    {
      id: "invierno",
      title: "Experiencias Invernales en los Alpes",
      image: "https://images.unsplash.com/photo-1551867633-194f125bddfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "El invierno transforma los Alpes en un paraíso de actividades y paisajes nevados."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Paisajes Alpinos en Suiza: Guía completa | Blog Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre los majestuosos paisajes alpinos de Suiza. Una guía completa sobre los mejores miradores, rutas y experiencias en los Alpes suizos." 
        />
        <meta
          name="keywords"
          content="paisajes alpinos suiza, alpes suizos, montañas suiza, matterhorn, jungfraujoch, zermatt, senderismo alpes"
        />
        <link rel="canonical" href="https://descubresuiza.com/experiencias/paisajes" />
        <meta property="og:title" content="Paisajes Alpinos en Suiza: Guía completa | Blog Descubre Suiza" />
        <meta property="og:description" content="Descubre los majestuosos paisajes alpinos de Suiza. Una guía completa sobre los mejores miradores, rutas y experiencias en los Alpes suizos." />
        <meta property="og:url" content="https://descubresuiza.com/experiencias/paisajes" />
        <meta property="og:type" content="article" />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-20">
        <SwissProgressBar showInHeader={true} />
      </div>
      
      <main className="flex-grow pt-16">
        <ExperienciasHeader
          title="Paisajes Alpinos de Suiza: Una experiencia inolvidable"
          description="Descubre las maravillas naturales de los Alpes suizos: picos nevados, glaciares y vistas panorámicas incomparables."
          image="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          icon={<Mountain className="h-12 w-12 text-white" />}
          date="5 abril, 2024"
          readingTime="12 min"
          category="Naturaleza"
          tags={["montañas", "alpes", "senderismo", "paisajes"]}
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <article className="lg:col-span-2 prose prose-lg max-w-none">
                <p className="lead text-xl text-gray-600">
                  Los Alpes suizos representan la esencia del paisaje alpino en Europa. Con sus majestuosos picos nevados, valles verdes y glaciares milenarios, ofrecen una experiencia que combina la grandiosidad de la naturaleza con la precisión y el cuidado característicos de Suiza.
                </p>
                
                <h2>La grandeza de los Alpes suizos</h2>
                <p>
                  La cordillera alpina ocupa aproximadamente el 60% del territorio suizo, creando un paisaje de contrastes donde la naturaleza se muestra en su máximo esplendor. Estos macizos montañosos no solo son el hogar de picos emblemáticos como el Matterhorn o el Eiger, sino también de ecosistemas únicos adaptados a la alta montaña.
                </p>
                
                <div className="my-8">
                  <img 
                    src="https://images.unsplash.com/photo-1484507175567-a114f764f78b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Panorámica de los Alpes suizos con sus picos nevados" 
                    className="rounded-lg w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">Panorámica de los Alpes suizos en un día despejado</p>
                </div>
                
                <p>
                  Lo que hace especial a los Alpes suizos no es solo su belleza natural, sino también la accesibilidad. A diferencia de otras regiones montañosas del mundo, Suiza ha desarrollado una infraestructura que permite acceder a puntos panorámicos espectaculares sin necesidad de ser un alpinista experimentado. Teleféricos, trenes cremallera y senderos bien señalizados ponen al alcance de todos vistas que en otros lugares serían exclusivas para montañeros.
                </p>
                
                <h2>Destinos imprescindibles en los Alpes suizos</h2>
                <p>
                  Cada rincón de los Alpes suizos ofrece paisajes únicos, pero hay algunos lugares que destacan por su espectacularidad y por las experiencias que ofrecen al visitante.
                </p>
                
                <h3>Zermatt y el Matterhorn</h3>
                <p>
                  La silueta piramidal del Matterhorn (4,478 m) es probablemente la imagen más reconocible de Suiza. Este pico, también conocido como Cervino, se alza majestuoso sobre la localidad libre de coches de Zermatt, creando un paisaje de postal. El mirador de Gornergrat, accesible en tren cremallera, ofrece una de las mejores vistas del Matterhorn y de un impresionante panorama de 29 picos de más de 4,000 metros.
                </p>
                
                <div className="my-8">
                  <img 
                    src="https://images.unsplash.com/photo-1565108880991-e2d5f3a2a7a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="El Matterhorn reflejado en el lago Riffelsee" 
                    className="rounded-lg w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">El Matterhorn reflejado en el lago Riffelsee, cerca de Zermatt</p>
                </div>
                
                <div className="bg-blue-50 p-6 rounded-lg my-8 border-l-4 border-blue-500">
                  <h4 className="font-bold text-blue-800 mb-2">Consejo de experto local</h4>
                  <p className="text-blue-800">
                    Para fotografiar el Matterhorn sin turistas, dirígete al lago Riffelsee muy temprano por la mañana. La luz del amanecer iluminando la montaña y su reflejo en el lago ofrece una oportunidad fotográfica inmejorable.
                  </p>
                </div>
                
                <h3>Jungfraujoch: El Techo de Europa</h3>
                <p>
                  A 3,454 metros de altitud, el Jungfraujoch es la estación de tren más alta de Europa. El viaje hasta allí en el histórico tren cremallera es una experiencia en sí misma, atravesando túneles excavados en la montaña hace más de un siglo. Una vez arriba, las vistas del glaciar Aletsch (el más grande de los Alpes) y de las cumbres circundantes son simplemente espectaculares.
                </p>
                
                <p>
                  El complejo del Jungfraujoch incluye el Palacio de Hielo, excavado dentro del glaciar, miradores panorámicos y la Esfinge, un observatorio científico que permite vistas de 360° del paisaje alpino.
                </p>
                
                <h3>Valle de Lauterbrunnen</h3>
                <p>
                  Conocido como el "valle de las 72 cascadas", Lauterbrunnen es un profundo valle glacial con paredes verticales de más de 300 metros de altura por las que se precipitan numerosas cascadas. La más famosa es la cascada Staubbach, que con sus 297 metros de caída libre, inspiró al poeta Goethe y al compositor Mendelssohn.
                </p>
                
                <div className="my-8">
                  <img 
                    src="https://images.unsplash.com/photo-1569861623089-fdf4cd7a0506?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Valle de Lauterbrunnen con sus cascadas y cabañas tradicionales" 
                    className="rounded-lg w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">Valle de Lauterbrunnen, inspiración para Rivendell en El Señor de los Anillos</p>
                </div>
                
                <p>
                  Este valle no solo impresiona por sus cascadas, sino también por las cabañas tradicionales suizas que salpican sus prados verdes, creando una estampa idílica que parece sacada de un cuento. No es casualidad que J.R.R. Tolkien se inspirara en Lauterbrunnen para crear Rivendell, el hogar élfico de El Señor de los Anillos.
                </p>
                
                <h2>La naturaleza alpina a través de las estaciones</h2>
                <p>
                  Los Alpes suizos ofrecen experiencias completamente diferentes según la época del año en que se visiten. Cada estación tiene su propio encanto y transforma el paisaje de manera radical.
                </p>
                
                <h3>Primavera alpina (abril a junio)</h3>
                <p>
                  Cuando la nieve comienza a derretirse en las zonas bajas, los prados alpinos se cubren de un espectáculo floral único. Flores como edelweiss, gencianas y orquídeas alpinas tapizan los prados creando un colorido contraste con las cumbres aún nevadas. Es también la época en que las cascadas muestran su máximo caudal debido al deshielo.
                </p>
                
                <h3>Verano en las alturas (julio a septiembre)</h3>
                <p>
                  El verano es la temporada ideal para el senderismo y las actividades al aire libre. Los días largos y el clima suave permiten recorrer los más de 65,000 kilómetros de senderos señalizados que recorren el país. Las vacas regresan a los pastos de altura, añadiendo el sonido característico de sus cencerros al paisaje sonoro de los Alpes.
                </p>
                
                <h3>El espectáculo otoñal (octubre a noviembre)</h3>
                <p>
                  En otoño, los bosques que cubren las laderas bajas de los Alpes se tiñen de dorados, rojos y ocres, creando un contraste espectacular con el azul del cielo y el blanco de las primeras nieves en las cumbres. Es una época menos turística pero igualmente hermosa para visitar los Alpes.
                </p>
                
                <h3>El reino invernal (diciembre a marzo)</h3>
                <p>
                  El invierno transforma los Alpes en un paisaje de cuento de hadas. Los picos y valles cubiertos de nieve ofrecen no solo oportunidades para deportes de invierno, sino también paisajes de una belleza serena y majestuosa. Los pueblos alpinos iluminados al anochecer contra el fondo de montañas nevadas crean imágenes de una belleza inigualable.
                </p>
                
                <div className="my-8">
                  <img 
                    src="https://images.unsplash.com/photo-1520190282873-afe1285c9a2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Pueblo alpino en invierno con montañas nevadas al fondo" 
                    className="rounded-lg w-full h-auto"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">Pueblo alpino suizo durante el invierno</p>
                </div>
                
                <h2>Conservación y sostenibilidad en los Alpes</h2>
                <p>
                  La belleza de los paisajes alpinos suizos no es solo resultado de la naturaleza, sino también de siglos de gestión sostenible por parte de sus habitantes. Hoy, Suiza lidera esfuerzos para proteger estos frágiles ecosistemas del cambio climático, que amenaza los glaciares y la biodiversidad alpina.
                </p>
                
                <p>
                  Como visitante consciente, puedes contribuir a estos esfuerzos siguiendo las rutas marcadas, respetando la fauna y flora locales, y apoyando iniciativas turísticas sostenibles que ayuden a preservar estos paisajes para futuras generaciones.
                </p>
                
                <h2>¿Cómo vivir la experiencia alpina?</h2>
                <p>
                  Explorar los Alpes suizos puede hacerse de muchas formas, desde excursiones autoguiadas hasta experiencias personalizadas con guías expertos que conocen los secretos mejor guardados de las montañas. La ventaja de contar con guías locales es acceder a lugares menos conocidos pero igualmente espectaculares, evitando las aglomeraciones de los puntos más turísticos.
                </p>
                
                <p>
                  Una experiencia personalizada permite adaptar los recorridos a tus intereses específicos, ya sea la fotografía paisajística, la observación de fauna alpina, o simplemente disfrutar de las vistas desde los mejores miradores en los momentos del día con mejor luz.
                </p>
                
                <div className="bg-red-50 p-6 rounded-lg my-8 border-l-4 border-red-500">
                  <h4 className="font-bold text-red-800 mb-2">¿Quieres vivir esta experiencia?</h4>
                  <p className="text-red-800 mb-4">
                    En Descubre Suiza podemos organizar tu experiencia personalizada en los Alpes suizos, adaptada a tus preferencias y nivel de actividad. Contáctanos para diseñar juntos tu aventura alpina ideal.
                  </p>
                  <Link to="/contacto" onClick={handleContactClick}>
                    <Button className="bg-red-600 hover:bg-red-700 text-white">
                      Solicitar información
                    </Button>
                  </Link>
                </div>
                
                <h2>Conclusión</h2>
                <p>
                  Los paisajes alpinos de Suiza representan una de las maravillas naturales más impresionantes de Europa. Su combinación de accesibilidad y grandiosidad los convierte en un destino único para los amantes de la naturaleza y la fotografía. Tanto si buscas aventura como tranquilidad, los Alpes suizos ofrecen experiencias que quedarán grabadas en tu memoria para siempre.
                </p>
                
                <p>
                  Ya sea admirando el amanecer sobre el Matterhorn, contemplando el vasto glaciar Aletsch desde el Jungfraujoch, o paseando por los idílicos prados del valle de Lauterbrunnen, cada momento en los Alpes suizos se convierte en una postal viviente que trasciende cualquier fotografía.
                </p>
                
                {/* Article footer with share options */}
                <div className="border-t border-gray-200 mt-8 pt-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <Button variant="ghost" size="sm" className="flex items-center gap-2">
                        <ThumbsUp className="h-4 w-4" /> 
                        <span>Me gusta</span>
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleShare("facebook")} className="flex items-center gap-2">
                        <Share2 className="h-4 w-4" /> 
                        <span>Compartir</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="flex items-center gap-2">
                        <Bookmark className="h-4 w-4" /> 
                        <span>Guardar</span>
                      </Button>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm text-gray-500">Artículo actualizado: 5 abril, 2024</span>
                    </div>
                  </div>
                </div>
                
                {/* Author bio */}
                <div className="flex items-start space-x-4 border-t border-b border-gray-200 my-8 py-6">
                  <Avatar className="w-14 h-14">
                    <AvatarImage src="/lovable-uploads/22d7f98f-6688-411b-b7ff-542ed253550d.png" />
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Ana Suárez</p>
                    <p className="text-sm text-gray-600">Guía de montaña certificada y experta en los Alpes suizos con más de 15 años de experiencia. Ana ha recorrido cada rincón de las montañas suizas y comparte su conocimiento a través de artículos y experiencias personalizadas.</p>
                  </div>
                </div>
              </article>
              
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-8">
                {/* Contact form */}
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-28">
                  <h3 className="font-bold text-lg mb-4">¿Te gustaría vivir esta experiencia?</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Cuéntanos qué te gustaría ver y hacer en los Alpes suizos y te prepararemos una propuesta personalizada.
                  </p>
                  <form className="space-y-4" onSubmit={(e) => {
                    e.preventDefault();
                    toast({
                      title: "Solicitud enviada",
                      description: "Nos pondremos en contacto contigo pronto para brindarte más información.",
                      duration: 3000,
                    });
                  }}>
                    <div>
                      <Input placeholder="Nombre" required />
                    </div>
                    <div>
                      <Input type="email" placeholder="Email" required />
                    </div>
                    <div>
                      <Textarea 
                        placeholder="¿Qué te gustaría experimentar en los Alpes suizos?" 
                        className="min-h-[100px]" 
                        required 
                      />
                    </div>
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                      Solicitar información
                    </Button>
                  </form>
                  <p className="text-xs text-gray-500 mt-3">
                    Al enviar este formulario, aceptas nuestra política de privacidad.
                  </p>
                </div>
                
                {/* Related articles */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-4">Artículos relacionados</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((post) => (
                      <Link to={`/experiencias/${post.id}`} key={post.id} className="block group">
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
                            <p className="text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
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
                    <Badge variant="outline" className="bg-white">montañas</Badge>
                    <Badge variant="outline" className="bg-white">alpes</Badge>
                    <Badge variant="outline" className="bg-white">senderismo</Badge>
                    <Badge variant="outline" className="bg-white">paisajes</Badge>
                    <Badge variant="outline" className="bg-white">zermatt</Badge>
                    <Badge variant="outline" className="bg-white">jungfrau</Badge>
                    <Badge variant="outline" className="bg-white">glaciares</Badge>
                    <Badge variant="outline" className="bg-white">fotografía</Badge>
                  </div>
                </div>
                
                {/* Newsletter */}
                <div className="bg-red-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Suscríbete a nuestro blog</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Recibe los mejores artículos y consejos sobre viajes a Suiza en tu email.
                  </p>
                  <form className="space-y-3" onSubmit={(e) => {
                    e.preventDefault();
                    toast({
                      title: "¡Suscripción exitosa!",
                      description: "Gracias por suscribirte a nuestro blog.",
                      duration: 3000,
                    });
                  }}>
                    <Input type="email" placeholder="Tu email" required />
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                      Suscribirme
                    </Button>
                  </form>
                </div>
              </div>
            </div>
            
            {/* Comments section */}
            <div className="mt-16 pt-8 border-t border-gray-200 lg:col-span-2 lg:pr-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <MessageSquare className="mr-2 h-5 w-5" />
                Comentarios
              </h2>
              
              <div className="space-y-6 mb-8">
                <div className="border border-gray-100 rounded-lg p-6 bg-white">
                  <div className="flex items-start space-x-4">
                    <Avatar>
                      <AvatarFallback>MR</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">Miguel Rodríguez</h4>
                        <span className="text-sm text-gray-500">2 días atrás</span>
                      </div>
                      <p className="text-gray-600 mt-2">
                        ¡Excelente artículo! Visité Zermatt el año pasado y puedo confirmar que las vistas del Matterhorn son impresionantes. El consejo sobre ir temprano al lago Riffelsee es muy acertado, conseguimos fotos increíbles al amanecer.
                      </p>
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <button className="flex items-center hover:text-gray-700">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          <span>5</span>
                        </button>
                        <span className="mx-2">•</span>
                        <button className="hover:text-gray-700">Responder</button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="border border-gray-100 rounded-lg p-6 bg-white">
                  <div className="flex items-start space-x-4">
                    <Avatar>
                      <AvatarFallback>LC</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">Laura Castillo</h4>
                        <span className="text-sm text-gray-500">1 semana atrás</span>
                      </div>
                      <p className="text-gray-600 mt-2">
                        Me encantaría saber más sobre excursiones guiadas en el valle de Lauterbrunnen. ¿Tienen algún tour específico que incluya visitas a las cascadas más importantes? Estoy planeando un viaje para junio.
                      </p>
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <button className="flex items-center hover:text-gray-700">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          <span>3</span>
                        </button>
                        <span className="mx-2">•</span>
                        <button className="hover:text-gray-700">Responder</button>
                      </div>
                      
                      {/* Reply */}
                      <div className="mt-4 pl-6 border-l-2 border-gray-100">
                        <div className="flex items-start space-x-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src="/lovable-uploads/22d7f98f-6688-411b-b7ff-542ed253550d.png" />
                            <AvatarFallback>AS</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center">
                              <h5 className="font-medium text-sm">Ana Suárez</h5>
                              <Badge className="ml-2 text-xs" variant="outline">Autor</Badge>
                              <span className="text-xs text-gray-500 ml-2">2 días atrás</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              ¡Hola Laura! Tenemos varios tours personalizados por el valle de Lauterbrunnen en junio, justo cuando las cascadas están en su máximo esplendor por el deshielo. Te sugiero que nos contactes a través del formulario y te enviaremos opciones específicas para tu fecha de viaje.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Comment form */}
              <Card className="p-6">
                <h3 className="font-bold mb-4">Deja un comentario</h3>
                <form onSubmit={handleCommentSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                      <Input 
                        id="name" 
                        value={commentName} 
                        onChange={(e) => setCommentName(e.target.value)}
                        required 
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <Input 
                        id="email" 
                        type="email" 
                        value={commentEmail} 
                        onChange={(e) => setCommentEmail(e.target.value)}
                        required 
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">Comentario</label>
                    <Textarea 
                      id="comment" 
                      className="min-h-[150px]" 
                      value={commentContent} 
                      onChange={(e) => setCommentContent(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button type="submit" className="bg-red-600 hover:bg-red-700">Enviar comentario</Button>
                  </div>
                </form>
              </Card>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">¿Quieres vivir la experiencia de los Alpes suizos?</h2>
              <p className="text-lg opacity-90 mb-8">
                Podemos diseñar una experiencia personalizada en los Alpes suizos adaptada a tus intereses, tiempo disponible y nivel de actividad física. Desde excursiones panorámicas hasta rutas de senderismo, tenemos opciones para todos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contacto">
                  <Button className="bg-white text-red-600 hover:bg-gray-100 px-6 py-2">
                    Contactar ahora
                  </Button>
                </Link>
                <Link to="/experiencias/lagos">
                  <Button variant="outline" className="bg-transparent border-white text-white hover:bg-red-700 px-6 py-2">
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
