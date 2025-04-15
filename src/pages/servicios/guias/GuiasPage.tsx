import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { MapPin, Clock, Languages, Award, UserCheck, ScreenShare, ShieldCheck, MessageSquareHeart, BookOpen } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SwissProgressBar from "@/components/SwissProgressBar";
import ImageWithFallback from "@/components/ImageWithFallback";

// Guide interface
interface GuideProfile {
  id: number;
  name: string;
  role: string;
  languages: string[];
  experience: number;
  specialty: string;
  image: string;
  description: string;
}

// Testimonial interface
interface Testimonial {
  id: number;
  name: string;
  location: string;
  message: string;
  rating: number;
  date: string;
  avatar?: string;
}

const GuiasPage = () => {
  // Sample guides data
  const guides: GuideProfile[] = [
    {
      id: 1,
      name: "María González",
      role: "Guía Senior",
      languages: ["Español", "Inglés", "Alemán"],
      experience: 12,
      specialty: "Historia y arquitectura",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      description: "Especializada en la arquitectura histórica de Zúrich, María tiene un profundo conocimiento de la evolución de la ciudad desde la época medieval hasta la actualidad."
    },
    {
      id: 2,
      name: "Carlos Mendoza",
      role: "Guía Senior",
      languages: ["Español", "Francés", "Italiano"],
      experience: 10,
      specialty: "Gastronomía y cultura",
      image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      description: "Carlos es un apasionado de la gastronomía suiza y puede guiarte a través de las mejores experiencias culinarias que cada cantón tiene para ofrecer."
    },
    {
      id: 3,
      name: "Sofia Weber",
      role: "Guía Especializada",
      languages: ["Alemán", "Español", "Inglés", "Francés"],
      experience: 8,
      specialty: "Montañismo y aventura",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      description: "Con certificación en montañismo y primeros auxilios, Sofia es la guía perfecta para aquellos que buscan aventuras en los Alpes suizos."
    },
    {
      id: 4,
      name: "Daniel Müller",
      role: "Guía Especializado",
      languages: ["Alemán", "Inglés", "Francés"],
      experience: 15,
      specialty: "Flora y fauna alpina",
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      description: "Biólogo de profesión, Daniel ofrece tours educativos sobre la biodiversidad única que se encuentra en las montañas y lagos suizos."
    },
  ];

  // Sample testimonials
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Juan Pérez",
      location: "Madrid, España",
      message: "María nos guió por Zúrich y fue una experiencia increíble. Su conocimiento de la historia local hizo que cada edificio cobrara vida. Definitivamente volveré a contratar sus servicios en mi próximo viaje a Suiza.",
      rating: 5,
      date: "Marzo 2023",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      name: "Ana Silva",
      location: "Lisboa, Portugal",
      message: "Carlos nos llevó en un tour gastronómico por Ginebra que superó todas nuestras expectativas. Su pasión por la comida y el vino suizo es contagiosa. Una experiencia que recomiendo a todos los amantes de la buena comida.",
      rating: 5,
      date: "Junio 2023",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      name: "Roberto Gómez",
      location: "Buenos Aires, Argentina",
      message: "Sofia nos guió en nuestra excursión a Interlaken y fue absolutamente profesional. Su conocimiento de las montañas y las medidas de seguridad nos hizo sentir muy cómodos durante toda la aventura.",
      rating: 5,
      date: "Agosto 2023",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Guías Profesionales en Suiza | Descubre Suiza</title>
        <meta name="description" content="Guías locales profesionales bilingües para turismo en Suiza ✓ Conocimiento experto ✓ Tours personalizados ✓ Experiencias exclusivas ✓ Guías certificados" />
        <meta name="keywords" content="guías turísticos suiza, guías locales suiza, guías profesionales suiza, guías bilingües, guías español suiza" />
        <link rel="canonical" href="https://descubresuiza.com/servicios/guias" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Guías Profesionales en Suiza | Descubre Suiza" />
        <meta property="og:description" content="Contrata guías turísticos profesionales bilingües para descubrir Suiza con expertos locales que te ofrecerán una experiencia única y personalizada." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/servicios/guias" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Guías Profesionales en Suiza | Descubre Suiza" />
        <meta name="twitter:description" content="Contrata guías turísticos profesionales bilingües para descubrir Suiza con expertos locales que te ofrecerán una experiencia única y personalizada." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/servicios/guias" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/servicios/guias" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/servicios/guias" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/servicios/guias" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/servicios/guias" />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
                Guías Profesionales
              </div>
              <h1 className="text-4xl font-bold text-red-600 mb-4">Descubre Suiza con Guías Expertos Locales</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Nuestro equipo de guías profesionales bilingües te acompañará en cada paso del camino, compartiendo conocimientos privilegiados sobre la cultura, historia y secretos de cada rincón que visites.
              </p>
            </div>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                  <Languages className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Multilingües</h3>
                <p className="text-gray-600">
                  Nuestros guías hablan español, inglés, alemán, francés e italiano para garantizar una comunicación fluida.
                </p>
              </motion.div>
              
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Certificados</h3>
                <p className="text-gray-600">
                  Todos nuestros guías están certificados y cuentan con amplia experiencia en turismo suizo.
                </p>
              </motion.div>
              
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                  <UserCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Locales</h3>
                <p className="text-gray-600">
                  Conocimiento local profundo que te permitirá descubrir lugares y experiencias fuera de las rutas turísticas habituales.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Meet Our Guides Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Conoce a Nuestros Guías</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Nuestro equipo está formado por profesionales apasionados por Suiza, su cultura, historia y naturaleza. Cada uno aporta conocimientos especializados para enriquecer tu experiencia.
              </p>
            </div>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {guides.map((guide) => (
                <motion.div 
                  key={guide.id}
                  variants={itemVariants}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <AspectRatio ratio={1/1}>
                    <ImageWithFallback 
                      src={guide.image} 
                      alt={`Foto de ${guide.name}`} 
                      className="w-full h-full object-cover"
                      fallbackSrc="/placeholder.svg"
                    />
                  </AspectRatio>
                  
                  <div className="p-6">
                    <h3 className="font-bold text-lg">{guide.name}</h3>
                    <p className="text-red-600 mb-2">{guide.role}</p>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <MapPin className="h-4 w-4 mr-1 text-red-500" />
                      <span>Suiza</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <Clock className="h-4 w-4 mr-1 text-red-500" />
                      <span>{guide.experience} años de experiencia</span>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-1">Especialidad:</p>
                      <Badge className="bg-red-100 text-red-800 hover:bg-red-200">
                        {guide.specialty}
                      </Badge>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-1">Idiomas:</p>
                      <div className="flex flex-wrap gap-1">
                        {guide.languages.map((language, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {language}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">{guide.description}</p>
                    
                    <Button className="w-full bg-red-600 hover:bg-red-700">
                      Solicitar como guía
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        
        {/* Services and Benefits */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">¿Por qué elegir nuestros guías?</h2>
                <p className="text-lg text-gray-600">
                  Más allá del conocimiento turístico convencional, nuestros guías ofrecen un valor añadido que transforma tu visita en una experiencia memorable.
                </p>
              </div>
              
              <div className="space-y-6">
                <Card className="shadow-sm border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="mr-4 bg-red-100 p-3 rounded-full text-red-600">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Conocimiento experto</h3>
                        <p className="text-gray-600">
                          Historia, cultura, arquitectura, gastronomía y curiosidades locales explicadas de manera amena y didáctica adaptada a tus intereses.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="shadow-sm border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="mr-4 bg-red-100 p-3 rounded-full text-red-600">
                        <ScreenShare className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Experiencias exclusivas</h3>
                        <p className="text-gray-600">
                          Acceso a lugares fuera del circuito turístico convencional, contacto con habitantes locales y experiencias auténticas que no encontrarías por tu cuenta.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="shadow-sm border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="mr-4 bg-red-100 p-3 rounded-full text-red-600">
                        <ShieldCheck className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Seguridad y tranquilidad</h3>
                        <p className="text-gray-600">
                          Viaja con confianza sabiendo que cuentas con un experto local que conoce perfectamente el entorno, las costumbres y cómo moverte de forma segura.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="shadow-sm border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="mr-4 bg-red-100 p-3 rounded-full text-red-600">
                        <MessageSquareHeart className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Atención personalizada</h3>
                        <p className="text-gray-600">
                          Tours adaptados a tu ritmo, preferencias e intereses. Atención cercana y personalizada para resolver todas tus dudas y necesidades durante tu visita.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
        
        {/* Testimonials */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Lo que dicen nuestros clientes</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Las opiniones de quienes han vivido la experiencia con nuestros guías son nuestro mayor orgullo.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <motion.div 
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
                >
                  <div className="flex items-center mb-4">
                    {testimonial.avatar && (
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                        <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{testimonial.date}</p>
                  </div>
                  
                  <p className="italic text-gray-600">{testimonial.message}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-10">
              <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                Ver más testimonios
              </Button>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">¿Listo para vivir Suiza con un guía profesional?</h2>
              <p className="mb-8 text-lg">
                Contacta con nosotros y te asignaremos el guía perfecto para tu visita. Personaliza tu experiencia y aprovecha al máximo tu tiempo en Suiza.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
                <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                  <Link to="/contacto" className="w-full">Solicitar guía</Link>
                </Button>
                <Button variant="outline" className="border-white text-red-600 hover:bg-white/10 text-lg py-6">
                  <Link to="/tours" className="w-full">Ver todos los tours</Link>
                </Button>
              </div>
              
              <p className="mt-6 text-sm opacity-80">
                Todas nuestras experiencias guiadas incluyen transporte, entradas a atracciones y atención personalizada.
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default GuiasPage;
