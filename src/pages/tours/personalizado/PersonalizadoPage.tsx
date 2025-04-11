
import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Users,
  Settings,
  Star,
  Check,
  MapPin,
  CalendarClock,
  Compass,
  Heart,
  Map,
  Wand,
  Camera,
  MessageSquare,
  Award,
  Coffee,
  Mountain,
  Sparkles,
  GlassWater,
  Send,
  ChevronRight,
  PlayCircle,
  Clock8,
  Smile,
  Ticket
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ToursCTA } from "../components/ToursCTA";
import { useToast } from "@/components/ui/use-toast";

const PersonalizadoPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { toast } = useToast();
  const videoRef = useRef(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  
  const handlePlayVideo = () => {
    if (videoRef.current) {
      // If not already playing, send postMessage to play
      if (!videoPlaying) {
        videoRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "playVideo",
            args: [],
          }),
          "*"
        );
        setVideoPlaying(true);
      }
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    toast({
      title: "¡Gracias por tu interés!",
      description: "Te enviaremos novedades sobre tours personalizados.",
      variant: "default",
    });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Tour Personalizado en Suiza | A Tu Medida | Descubre Suiza</title>
        <meta
          name="description"
          content="Diseña tu propio tour en Suiza con expertos locales. Tours completamente personalizados según tus intereses, tiempo y presupuesto. Experiencia exclusiva y a medida."
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/personalizado" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour Personalizado en Suiza | A Tu Medida | Descubre Suiza" />
        <meta property="og:description" content="Diseña tu propio tour en Suiza con expertos locales. Tours completamente personalizados según tus intereses, tiempo y presupuesto." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/personalizado" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/518e23a1-0e57-48c5-86b5-75da53e07e13.png" />
      </Helmet>
      
      <main className="flex-grow">
        <section className="bg-gradient-to-b from-white via-blue-50 to-sky-100 pt-16 pb-20 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="swiss-pattern" patternUnits="userSpaceOnUse" width="100" height="100" patternTransform="scale(2) rotate(0)">
                  <rect x="0" y="0" width="100%" height="100%" fill="rgba(255,255,255,0.4)"/>
                  <path d="M25,25 L75,25 L75,75 L25,75 Z" fill="rgba(255,0,0,0.05)"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#swiss-pattern)"/>
            </svg>
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col justify-center items-center text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-block px-4 py-1.5 bg-gradient-to-r from-red-600 to-red-500 text-white text-sm font-semibold rounded-full mb-3 shadow-md"
              >
                <Sparkles className="h-4 w-4 inline mr-1" aria-hidden="true" /> Experiencia Premium
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              >
                Tu Suiza, <span className="text-red-600 italic">Tu Manera</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-lg md:text-xl text-gray-700 max-w-3xl mb-8"
              >
                Diseñamos experiencias inolvidables completamente adaptadas a tus intereses,
                tiempo y presupuesto. Tu aventura suiza, exactamente como la imaginas.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap justify-center gap-6 mb-10"
              >
                <div className="flex items-center space-x-2 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <Clock className="h-5 w-5 text-red-500" aria-hidden="true" />
                  <span>Duración flexible</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <Users className="h-5 w-5 text-red-500" aria-hidden="true" />
                  <span>Grupos personalizados</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <Settings className="h-5 w-5 text-red-500" aria-hidden="true" />
                  <span>100% configurable</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <Star className="h-5 w-5 text-yellow-500" aria-hidden="true" />
                  <span className="font-semibold">5.0/5</span>
                  <span className="text-gray-600">(146 reseñas)</span>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="w-full max-w-4xl relative"
              >
                <div className="absolute -right-4 -top-4 md:-right-10 md:-top-10 bg-red-600 text-white p-3 md:p-4 rounded-lg shadow-lg z-10 transform rotate-6">
                  <Wand className="h-6 w-6 md:h-8 md:w-8" />
                </div>
                <img
                  src="/lovable-uploads/518e23a1-0e57-48c5-86b5-75da53e07e13.png"
                  alt="Tour personalizado en Suiza con vistas panorámicas del Matterhorn"
                  title="Diseña tu propia aventura en los Alpes Suizos"
                  className="w-full h-auto rounded-xl shadow-xl object-cover"
                />
                <div className="absolute left-4 bottom-4 md:left-8 md:bottom-8 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg flex items-center space-x-2 max-w-xs">
                  <div className="bg-red-600 rounded-full p-2 flex items-center justify-center">
                    <PlayCircle className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-sm font-medium">Mira cómo creamos experiencias únicas</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="mt-8 flex flex-col sm:flex-row gap-4"
              >
                <Button 
                  size="lg" 
                  variant="swiss"
                  className="text-base shadow-lg group focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                >
                  <Link to="/contacto" className="flex items-center">
                    Diseñar mi tour ahora
                    <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="swissOutline"
                  className="text-base hover:bg-red-50"
                >
                  <Link to="#como-funciona" className="flex items-center">
                    Ver cómo funciona
                    <ChevronRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Video Promocional */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="mb-6"
            >
              <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">DESCUBRE</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                La esencia de un tour personalizado
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Siente la libertad de explorar Suiza a tu manera, con acompañamiento experto en cada paso
              </p>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gray-900/40 flex items-center justify-center z-10" 
                   style={{ display: videoPlaying ? 'none' : 'flex' }}>
                <div className="bg-white/90 backdrop-blur-sm p-1 rounded-full" onClick={handlePlayVideo}>
                  <div className="bg-red-600 rounded-full p-4 cursor-pointer hover:bg-red-700 transition-colors">
                    <PlayCircle className="h-12 w-12 text-white" />
                  </div>
                </div>
              </div>
              <iframe 
                ref={videoRef}
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/ZR44rf8Q89g?enablejsapi=1" 
                title="Tour Personalizado en Suiza" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          </div>
        </section>
        
        {/* Sección de Beneficios - Mejorada con iconos más grandes y efectos */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Una experiencia incomparable
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Descubre por qué nuestros tours personalizados ofrecen una experiencia única
                que no encontrarás en ninguna agencia convencional.
              </p>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                {
                  icon: <Clock className="h-10 w-10" />,
                  title: "A tu ritmo",
                  description: "Sin prisas ni horarios impuestos. Dedica el tiempo que quieras a cada lugar y disfruta plenamente."
                },
                {
                  icon: <Heart className="h-10 w-10" />,
                  title: "Según tus pasiones",
                  description: "¿Te encanta la fotografía, la gastronomía o la historia? Diseñamos el tour alrededor de tus intereses."
                },
                {
                  icon: <Users className="h-10 w-10" />,
                  title: "Para tu grupo",
                  description: "Ya seas una familia con niños, una pareja o un grupo de amigos, adaptamos la experiencia."
                },
                {
                  icon: <MapPin className="h-10 w-10" />,
                  title: "Rincones secretos",
                  description: "Te llevamos a lugares mágicos fuera de las rutas turísticas que solo los locales conocemos."
                },
                {
                  icon: <CalendarClock className="h-10 w-10" />,
                  title: "Fechas flexibles",
                  description: "Elige el momento perfecto para tu viaje, incluso con poca anticipación si hay disponibilidad."
                },
                {
                  icon: <Compass className="h-10 w-10" />,
                  title: "Experiencias exclusivas",
                  description: "Acceso a actividades y lugares que normalmente no se incluyen en tours convencionales."
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group"
                >
                  <Card className="border-none shadow-md hover:shadow-xl transition-all h-full">
                    <CardContent className="pt-6 flex flex-col h-full">
                      <div className="rounded-full bg-gradient-to-br from-swiss-red-500 to-swiss-red-600 p-4 w-16 h-16 mb-4 flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform" aria-hidden="true">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-swiss-red-600 transition-colors">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        
        {/* ¿Cómo funciona? - Proceso mejorado con Timeline */}
        <section id="como-funciona" className="py-16 bg-white scroll-mt-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">PROCESO SENCILLO</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                  Cuatro pasos para tu aventura perfecta
                </h2>
                
                <div className="space-y-12">
                  {[
                    {
                      number: "01",
                      icon: <MessageSquare className="h-6 w-6 text-white" />,
                      title: "Comparte tus sueños",
                      description: "Cuéntanos tus intereses, el tiempo que dispones, fechas de viaje y cualquier preferencia especial que tengas para tu aventura en Suiza."
                    },
                    {
                      number: "02",
                      icon: <Map className="h-6 w-6 text-white" />,
                      title: "Recibe una propuesta personalizada",
                      description: "Nuestro equipo diseñará un itinerario a medida con opciones relevantes para ti y un presupuesto detallado sin compromiso."
                    },
                    {
                      number: "03",
                      icon: <Settings className="h-6 w-6 text-white" />,
                      title: "Ajustamos cada detalle",
                      description: "Revisamos juntos la propuesta y hacemos todos los cambios necesarios hasta que sea exactamente como deseas, sin costos adicionales."
                    },
                    {
                      number: "04",
                      icon: <Sparkles className="h-6 w-6 text-white" />,
                      title: "¡Vive la experiencia!",
                      description: "Disfruta de Suiza de una forma única con el respaldo de nuestros guías locales expertos que estarán contigo en todo momento."
                    }
                  ].map((step, index) => (
                    <motion.div 
                      key={index} 
                      className="flex gap-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className="relative">
                        <div className="bg-gradient-to-br from-swiss-red-500 to-swiss-red-600 rounded-full w-14 h-14 flex items-center justify-center shadow-lg">
                          {step.icon}
                        </div>
                        {index < 3 && (
                          <div className="absolute top-14 left-1/2 w-px h-14 bg-gray-200 transform -translate-x-1/2"></div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center mb-2">
                          <span className="text-xl font-semibold text-red-600 mr-2">{step.number}</span>
                          <h3 className="text-xl font-semibold">{step.title}</h3>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-10">
                  <Button 
                    size="xl" 
                    variant="swiss"
                    className="shadow-lg font-medium"
                    aria-label="Solicitar tour personalizado"
                  >
                    <Link to="/contacto" className="flex items-center">
                      <Send className="mr-2 h-5 w-5" aria-hidden="true" />
                      Solicitar mi tour personalizado
                    </Link>
                  </Button>
                </div>
              </motion.div>
              
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4">
                  <motion.img 
                    whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                    src="/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" 
                    alt="Familia disfrutando de un paseo por la ciudad vieja de Zúrich" 
                    title="Disfruta de momentos familiares inolvidables en Suiza"
                    className="rounded-lg shadow-md h-40 w-full object-cover sm:h-48 lg:h-64"
                  />
                  <motion.img 
                    whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                    src="/lovable-uploads/7b816b98-bd5a-481a-96a8-4ab2dc689acc.png" 
                    alt="Castillo de Chillon junto al lago Lemán en Suiza" 
                    title="Descubre los castillos históricos de Suiza"
                    className="rounded-lg shadow-md h-48 w-full object-cover lg:h-60"
                  />
                </div>
                <div className="space-y-4 mt-6">
                  <motion.img 
                    whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                    src="/lovable-uploads/b9a78f74-eda7-44ce-9086-f969292e4dd1.png" 
                    alt="Impresionantes montañas alpinas durante un tour personalizado en Suiza" 
                    title="Tours exclusivos por los Alpes Suizos"
                    className="rounded-lg shadow-md h-48 w-full object-cover lg:h-60"
                  />
                  <motion.img 
                    whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                    src="/lovable-uploads/e5980464-5641-464f-a41c-a1de107a15d3.png" 
                    alt="Valle alpino con cascada y pueblos tradicionales suizos" 
                    title="Experiencias únicas en los valles suizos"
                    className="rounded-lg shadow-md h-40 w-full object-cover sm:h-48 lg:h-64"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Explorando Posibilidades - Tabs Interactivas */}
        <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">POSIBILIDADES</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Explora tus opciones
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Estas son solo algunas de las experiencias que podemos incluir en tu tour personalizado.
                Las posibilidades son infinitas y se adaptan completamente a tus deseos.
              </p>
            </motion.div>
            
            <Tabs defaultValue="destinos" className="max-w-5xl mx-auto">
              <TabsList className="grid grid-cols-4 mb-8 w-full">
                <TabsTrigger value="destinos">Destinos</TabsTrigger>
                <TabsTrigger value="experiencias">Experiencias</TabsTrigger>
                <TabsTrigger value="actividades">Actividades</TabsTrigger>
                <TabsTrigger value="cultura">Cultura</TabsTrigger>
              </TabsList>
              
              <TabsContent value="destinos" className="focus:outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: "Ciudades históricas",
                      description: "Zürich, Berna, Lucerna, Ginebra y más, con visitas guiadas a medida.",
                      image: "/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png"
                    },
                    {
                      title: "Alpes suizos",
                      description: "Jungfraujoch, Zermatt, Interlaken y otros destinos alpinos impresionantes.",
                      image: "/lovable-uploads/b9a78f74-eda7-44ce-9086-f969292e4dd1.png"
                    },
                    {
                      title: "Lagos suizos",
                      description: "Paseos en barco, actividades acuáticas y visitas a pueblos lacustres.",
                      image: "/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png"
                    },
                    {
                      title: "Pueblos pintorescos",
                      description: "Descubre encantadores pueblos alpinos con arquitectura tradicional suiza.",
                      image: "/lovable-uploads/e5980464-5641-464f-a41c-a1de107a15d3.png"
                    },
                    {
                      title: "Regiones vinícolas",
                      description: "Visita viñedos en terrazas y disfruta de catas de vinos locales.",
                      image: "/lovable-uploads/c8e93392-4386-4e3b-90dd-5f921e699d0d.png"
                    },
                    {
                      title: "Fronteras con países vecinos",
                      description: "Combina tu viaje a Suiza con breves visitas a Italia, Francia o Alemania.",
                      image: "/lovable-uploads/90f61e30-78a0-4754-b042-8e6df5c4259d.png"
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ y: -8 }}
                      className="relative rounded-xl overflow-hidden shadow-md group h-64"
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        title={`Tour personalizado: ${item.title}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6">
                        <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="experiencias" className="focus:outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: "Experiencias gastronómicas",
                      description: "Degustaciones de chocolates, quesos, vinos y platos tradicionales suizos.",
                      image: "/lovable-uploads/90f61e30-78a0-4754-b042-8e6df5c4259d.png"
                    },
                    {
                      title: "Relojería tradicional",
                      description: "Visitas a talleres de relojería y demostraciones privadas de maestros relojeros.",
                      image: "/lovable-uploads/c8e93392-4386-4e3b-90dd-5f921e699d0d.png"
                    },
                    {
                      title: "Chocolate artesanal",
                      description: "Talleres de chocolate donde puedes crear tus propias delicias suizas.",
                      image: "/lovable-uploads/7b816b98-bd5a-481a-96a8-4ab2dc689acc.png"
                    },
                    {
                      title: "Paseos en helicóptero",
                      description: "Sobrevuela los Alpes y disfruta de vistas panorámicas inigualables.",
                      image: "/lovable-uploads/b9a78f74-eda7-44ce-9086-f969292e4dd1.png"
                    },
                    {
                      title: "Experiencias alpinas",
                      description: "Noche en refugios de montaña con fondues tradicionales bajo las estrellas.",
                      image: "/lovable-uploads/e5980464-5641-464f-a41c-a1de107a15d3.png"
                    },
                    {
                      title: "Wellness alpino",
                      description: "Relájate en spas de montaña con aguas termales naturales y vistas impresionantes.",
                      image: "/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png"
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ y: -8 }}
                      className="relative rounded-xl overflow-hidden shadow-md group h-64"
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        title={`Experiencia: ${item.title}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6">
                        <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="actividades" className="focus:outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: "Senderismo guiado",
                      description: "Rutas adaptadas a tu nivel con guías expertos y vistas inolvidables.",
                      image: "/lovable-uploads/69d8fad5-3138-47d7-8727-55e704974751.png"
                    },
                    {
                      title: "Fotografía especializada",
                      description: "Tours diseñados para capturar las mejores imágenes con consejos profesionales.",
                      image: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png"
                    },
                    {
                      title: "Deportes de nieve",
                      description: "Esquí, snowboard o raquetas de nieve en las mejores estaciones alpinas.",
                      image: "/lovable-uploads/1582afdd-aa9d-4351-8ab9-b274a2ab7ca1.png"
                    },
                    {
                      title: "Aventuras acuáticas",
                      description: "Rafting, paddle surf o paseos en barco por los cristalinos lagos suizos.",
                      image: "/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png"
                    },
                    {
                      title: "Actividades en familia",
                      description: "Experiencias divertidas y educativas para todas las edades.",
                      image: "/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png"
                    },
                    {
                      title: "Aventuras de adrenalina",
                      description: "Parapente, puenting o tirolinas entre montañas para los más atrevidos.",
                      image: "/lovable-uploads/b9a78f74-eda7-44ce-9086-f969292e4dd1.png"
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ y: -8 }}
                      className="relative rounded-xl overflow-hidden shadow-md group h-64"
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        title={`Actividad: ${item.title}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6">
                        <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="cultura" className="focus:outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: "Festivales locales",
                      description: "Participa en celebraciones tradicionales suizas según la temporada de tu viaje.",
                      image: "/lovable-uploads/c8e93392-4386-4e3b-90dd-5f921e699d0d.png"
                    },
                    {
                      title: "Museos y galerías",
                      description: "Visitas privadas a los mejores museos y exposiciones de arte contemporáneo.",
                      image: "/lovable-uploads/7b816b98-bd5a-481a-96a8-4ab2dc689acc.png"
                    },
                    {
                      title: "Artesanía tradicional",
                      description: "Talleres con artesanos locales para aprender técnicas ancestrales.",
                      image: "/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png"
                    },
                    {
                      title: "Historia y arquitectura",
                      description: "Recorridos por edificios históricos con explicaciones detalladas de expertos.",
                      image: "/lovable-uploads/e5980464-5641-464f-a41c-a1de107a15d3.png"
                    },
                    {
                      title: "Música y danzas tradicionales",
                      description: "Espectáculos privados de música alpina y danzas folclóricas suizas.",
                      image: "/lovable-uploads/90f61e30-78a0-4754-b042-8e6df5c4259d.png"
                    },
                    {
                      title: "Castillos medievales",
                      description: "Visitas exclusivas a castillos con acceso a áreas normalmente cerradas al público.",
                      image: "/lovable-uploads/7b816b98-bd5a-481a-96a8-4ab2dc689acc.png"
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ y: -8 }}
                      className="relative rounded-xl overflow-hidden shadow-md group h-64"
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        title={`Cultura: ${item.title}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6">
                        <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                ¿Tienes una idea específica que no ves aquí? ¡No hay problema! Podemos incorporar
                prácticamente cualquier experiencia que desees en tu tour personalizado.
              </p>
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white shadow-lg">
                <Link to="/contacto" className="flex items-center">
                  <Mountain className="mr-2 h-5 w-5" />
                  Comienza tu aventura
                </Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* Testimonios de Clientes Reales */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">TESTIMONIOS</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Experiencias de viajeros como tú
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Descubre lo que dicen nuestros clientes sobre sus tours personalizados
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "María y Pedro",
                  image: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
                  tour: "Tour romántico por Suiza",
                  quote: "Nuestro guía diseñó el viaje perfecto para celebrar nuestro aniversario. Cada detalle fue mágico, desde el picnic privado con vistas al Matterhorn hasta la cena romántica en un castillo. ¡Una experiencia inolvidable!",
                  rating: 5
                },
                {
                  name: "Familia González",
                  image: "/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png",
                  tour: "Aventura familiar en los Alpes",
                  quote: "Viajar con tres niños pequeños parecía complicado, pero los guías se adaptaron perfectamente a nuestro ritmo y necesidades. Los niños disfrutaron tanto como nosotros con actividades pensadas para todas las edades.",
                  rating: 5
                },
                {
                  name: "Grupo de amigos",
                  image: "/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png",
                  tour: "Aventuras en Suiza",
                  quote: "Queríamos combinar adrenalina con cultura y gastronomía, y lograron crear un itinerario perfecto. El parapente sobre los lagos, seguido de cata de chocolates fue espectacular. ¡Repetiremos seguro!",
                  rating: 5
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg p-6 h-full"
                >
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-red-500"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">{testimonial.tour}</p>
                    </div>
                  </div>
                  <div className="mb-4 flex">
                    {Array(testimonial.rating).fill(null).map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mt-12"
            >
              <Link to="/testimonios" className="text-red-600 hover:text-red-700 font-medium inline-flex items-center">
                Ver más testimonios
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
        
        {/* Preguntas Frecuentes */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">PREGUNTAS FRECUENTES</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Todo lo que necesitas saber
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Respuestas a las preguntas más comunes sobre nuestros tours personalizados
              </p>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Accordion type="single" collapsible className="w-full">
                {[
                  {
                    question: "¿Cuánto cuesta un tour personalizado?",
                    answer: "El costo varía según factores como duración, número de participantes, tipo de experiencias incluidas y temporada. Cada tour es único y diseñado específicamente para ti, por lo que te proporcionaremos un presupuesto detallado basado en tus preferencias y necesidades sin ningún compromiso."
                  },
                  {
                    question: "¿Con cuánta anticipación debo reservar?",
                    answer: "Recomendamos reservar con al menos 4-6 semanas de anticipación para asegurar disponibilidad, especialmente en temporada alta. Sin embargo, también podemos organizar tours con menor antelación cuando sea posible. ¡Contacta con nosotros y haremos todo lo posible por adaptarnos!"
                  },
                  {
                    question: "¿Los tours incluyen transporte y alojamiento?",
                    answer: "Sí, podemos incluir todo el transporte dentro de Suiza y gestionar reservas de alojamiento según tus preferencias. También ofrecemos la opción de organizar solo el guía y las actividades si ya tienes transporte y alojamiento."
                  },
                  {
                    question: "¿Tenéis guías que hablen español?",
                    answer: "¡Por supuesto! Contamos con guías locales que hablan español con fluidez, así como inglés, francés, alemán, italiano y otros idiomas. Siempre asignamos guías que hablen tu idioma preferido."
                  },
                  {
                    question: "¿Es posible modificar el itinerario durante el tour?",
                    answer: "Sí, mantenemos cierta flexibilidad durante los tours. Si surge algo inesperado o quieres dedicar más tiempo a un lugar en particular, haremos los ajustes posibles para adaptarnos a tus deseos, siempre teniendo en cuenta las reservas previas y disponibilidad."
                  },
                  {
                    question: "¿Puedo combinar varios países en un mismo tour personalizado?",
                    answer: "Absolutamente. Podemos diseñar itinerarios que incluyan países vecinos como Francia, Italia, Alemania o Austria. Nuestra especialidad es Suiza, pero también tenemos amplio conocimiento y contactos en los países limítrofes."
                  }
                ].map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-semibold">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-red-50 border border-red-100 rounded-lg p-6 mt-10 text-center"
            >
              <p className="text-gray-700 mb-4">
                ¿No encuentras respuesta a tu pregunta? Contáctanos directamente y te responderemos a la mayor brevedad.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white shadow-sm">
                <Link to="/contacto">Hacer una consulta</Link>
              </Button>
            </motion.div>
          </div>
        </section>
        
        {/* Sección "Perfecto para" - Nuevo */}
        <section className="py-16 bg-gradient-to-br from-swiss-red-600 via-swiss-red-500 to-swiss-red-700 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Perfecto para...
              </h2>
              <p className="text-lg opacity-90 max-w-3xl mx-auto">
                Nuestros tours personalizados son ideales para diversos tipos de viajeros
              </p>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                {
                  icon: <Users className="h-10 w-10" />,
                  title: "Familias",
                  description: "Actividades adaptadas para todas las edades y ritmo adecuado para viajar con niños."
                },
                {
                  icon: <Heart className="h-10 w-10" />,
                  title: "Parejas",
                  description: "Momentos románticos y experiencias íntimas en los lugares más espectaculares."
                },
                {
                  icon: <Coffee className="h-10 w-10" />,
                  title: "Grupos de amigos",
                  description: "Experiencias compartidas diseñadas según los intereses comunes del grupo."
                },
                {
                  icon: <Camera className="h-10 w-10" />,
                  title: "Aficionados a la fotografía",
                  description: "Rutas diseñadas para capturar los paisajes más impresionantes en los mejores momentos."
                },
                {
                  icon: <Award className="h-10 w-10" />,
                  title: "Eventos especiales",
                  description: "Celebraciones de aniversarios, pedidas de mano y otras ocasiones importantes."
                },
                {
                  icon: <Ticket className="h-10 w-10" />,
                  title: "Viajeros de negocios",
                  description: "Extensiones de viajes corporativos para aprovechar al máximo su estancia en Suiza."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-white rounded-full p-4 text-red-600 mb-4">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-white/80">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        
        {/* Sección de Newsletter - Nueva */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-gray-50 rounded-2xl shadow-md p-8 md:p-12"
            >
              <div className="text-center mb-8">
                <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">INSPIRACIÓN DE VIAJE</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Suscríbete a nuestras novedades
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Recibe inspiración para tu próxima aventura en Suiza, consejos de expertos locales y ofertas exclusivas.
                </p>
              </div>
              
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  required
                  aria-label="Correo electrónico"
                />
                <Button 
                  type="submit" 
                  variant="swiss"
                  className="sm:whitespace-nowrap"
                  aria-label="Suscribirse"
                >
                  Me quiero inspirar
                </Button>
              </form>
              
              <p className="text-xs text-gray-500 mt-4 text-center">
                Al suscribirte aceptas nuestra política de privacidad. Puedes darte de baja en cualquier momento.
              </p>
            </motion.div>
          </div>
        </section>
        
        {/* CTA Final */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-gradient-to-r from-blue-800 to-indigo-900 rounded-3xl overflow-hidden shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    ¿Listo para diseñar tu experiencia suiza ideal?
                  </h2>
                  <p className="text-lg text-blue-100 mb-8">
                    Nuestros expertos locales están esperando para crear un viaje inolvidable adaptado perfectamente a ti. ¡El viaje de tus sueños está a solo un mensaje de distancia!
                  </p>
                  <div className="space-y-4 sm:space-y-0 sm:flex sm:gap-4">
                    <Button 
                      size="lg" 
                      className="w-full sm:w-auto bg-white text-blue-900 hover:bg-blue-50 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-800"
                    >
                      <Link to="/contacto" className="flex items-center">
                        <Send className="mr-2 h-5 w-5" aria-hidden="true" />
                        Solicitar propuesta
                      </Link>
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="w-full sm:w-auto border-white text-white hover:bg-blue-800/50 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-800"
                    >
                      <Link to="/contacto" className="flex items-center">
                        <Clock8 className="mr-2 h-5 w-5" aria-hidden="true" />
                        Programar llamada
                      </Link>
                    </Button>
                  </div>
                </div>
                <div className="relative hidden lg:block">
                  <img 
                    src="/lovable-uploads/518e23a1-0e57-48c5-86b5-75da53e07e13.png" 
                    alt="Paisaje alpino en Suiza" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent"></div>
                  <div className="absolute bottom-12 left-12 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-sm">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star key={star} className="h-4 w-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <span className="font-medium text-sm">5.0/5</span>
                    </div>
                    <p className="text-sm text-gray-700 italic">
                      "El mejor tour que hemos hecho nunca. Totalmente personalizado y con atención al detalle."
                    </p>
                    <div className="flex items-center mt-2">
                      <Smile className="h-4 w-4 text-blue-600 mr-1" />
                      <span className="text-xs text-gray-600">Laura G. - Marzo 2023</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        
        <ToursCTA />
      </main>
      
      <Footer />
    </div>
  );
};

export default PersonalizadoPage;
