
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { 
  Car, 
  UserCheck, 
  Camera, 
  Compass, 
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { ServicesHeader } from "@/components/servicios/ServicesHeader";
import { ServicesCardGrid } from "@/components/servicios/ServicesCardGrid";
import { ServicesFeatures } from "@/components/servicios/ServicesFeatures";
import { ServicesCTA } from "@/components/servicios/ServicesCTA";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { FeedbackForm } from "@/components/FeedbackForm";

const Servicios = () => {
  const services = [
    {
      id: "traslados",
      title: "Traslados",
      description: "Servicio de transporte privado entre aeropuertos, hoteles y cualquier destino en Suiza.",
      icon: <Car className="h-10 w-10 text-red-600" />,
      link: "/servicios/traslados",
      features: [
        "Recogida puntual en aeropuertos y estaciones",
        "Vehículos de lujo con conductor profesional",
        "Servicio 24/7 todos los días del año",
        "Monitorización de vuelos y ajuste a retrasos"
      ]
    },
    {
      id: "guias",
      title: "Guías Turísticos",
      description: "Guías profesionales multilingües que compartirán contigo la historia y cultura de cada rincón de Suiza.",
      icon: <UserCheck className="h-10 w-10 text-red-600" />,
      link: "/servicios/guias",
      features: [
        "Guías certificados y con amplia experiencia",
        "Disponibles en español, inglés, francés y alemán",
        "Conocimiento profundo de la historia y cultura local",
        "Tours temáticos y especializados"
      ]
    },
    {
      id: "fotografias",
      title: "Sesiones Fotográficas",
      description: "Captura los momentos más especiales de tu viaje con nuestro servicio de fotografía profesional.",
      icon: <Camera className="h-10 w-10 text-red-600" />,
      link: "/servicios/fotografias",
      features: [
        "Fotógrafos profesionales con experiencia en turismo",
        "Sesiones en los mejores lugares panorámicos",
        "Edición profesional de las fotografías",
        "Entrega digital en alta resolución"
      ]
    },
    {
      id: "consultoria",
      title: "Consultoría de Viaje",
      description: "Planificación personalizada de tu viaje a Suiza, adaptada a tus intereses y necesidades.",
      icon: <Compass className="h-10 w-10 text-red-600" />,
      link: "/servicios/consultoria",
      features: [
        "Asesoramiento personalizado por expertos locales",
        "Itinerarios a medida según tus intereses",
        "Recomendaciones de alojamiento y restaurantes",
        "Asistencia durante todo el viaje"
      ]
    }
  ];

  // Variantes para animaciones
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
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
    <div>
      <Helmet>
        <title>Servicios | Descubre Suiza</title>
        <meta name="description" content="Descubre todos los servicios que ofrecemos para hacer de tu viaje a Suiza una experiencia inolvidable: traslados, guías turísticos, fotografía profesional y más." />
      </Helmet>
      
      <ServicesHeader />
      
      <div className="container mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Nuestros Servicios Premium</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            En Descubre Suiza nos especializamos en ofrecer servicios de alta calidad 
            para que tu experiencia en tierras helvéticas sea inolvidable.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Card className="h-full border-2 hover:border-red-600 transition-colors">
                <CardHeader>
                  <div className="mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link to={service.link} className="w-full">
                    <Button className="w-full">
                      Ver Detalles 
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      <ServicesFeatures />
      
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">PERSONALIZACIÓN</Badge>
            <h2 className="text-3xl font-bold mb-4">Servicios a Tu Medida</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Todos nuestros servicios pueden personalizarse según tus necesidades específicas. 
              Cuéntanos qué buscas y crearemos la experiencia perfecta para ti.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center p-6">
              <h3 className="text-xl font-bold mb-3">Para Individuales</h3>
              <p className="text-gray-600 mb-4">
                Experiencias exclusivas diseñadas para viajeros que buscan descubrir Suiza a su ritmo.
              </p>
              <Link to="/contacto" className="text-red-600 hover:text-red-700 font-medium">
                Saber más
              </Link>
            </Card>
            
            <Card className="text-center p-6">
              <h3 className="text-xl font-bold mb-3">Para Familias</h3>
              <p className="text-gray-600 mb-4">
                Actividades y tours pensados para todas las edades, con atención especial a los más pequeños.
              </p>
              <Link to="/contacto" className="text-red-600 hover:text-red-700 font-medium">
                Saber más
              </Link>
            </Card>
            
            <Card className="text-center p-6">
              <h3 className="text-xl font-bold mb-3">Para Empresas</h3>
              <p className="text-gray-600 mb-4">
                Soluciones corporativas para eventos, incentivos y viajes de negocios en Suiza.
              </p>
              <Link to="/contacto" className="text-red-600 hover:text-red-700 font-medium">
                Saber más
              </Link>
            </Card>
          </div>
        </div>
      </div>
      
      <ServicesCTA />
      
      <div className="container mx-auto py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">¿Tienes Preguntas?</h2>
            <p className="text-xl text-gray-600">
              Estamos aquí para ayudarte. Envíanos tu consulta y te responderemos a la brevedad.
            </p>
          </div>
          <FeedbackForm />
        </div>
      </div>
    </div>
  );
};

export default Servicios;
