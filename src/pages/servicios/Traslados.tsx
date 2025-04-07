
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage
} from "@/components/ui/breadcrumb";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Car, Plane, Clock, Shield, ThumbsUp, DollarSign, CheckCircle } from "lucide-react";
import ServicesCTA from "@/components/servicios/ServicesCTA";

const Traslados = () => {
  // Animaciones
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Servicios de Traslado | Descubre Suiza</title>
        <meta name="description" content="Servicios de traslado privado en Suiza. Traslados desde aeropuertos, estaciones y hoteles con choferes profesionales y vehículos de lujo." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen">
        {/* Hero Section */}
        <div className="relative h-[50vh] md:h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('/lovable-uploads/3a2a2b16-bd91-45ae-a330-6d25b4ccffb0.png')" }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex flex-col justify-center p-6 md:p-12 lg:p-24">
            <motion.div 
              className="max-w-5xl mx-auto text-white"
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="mb-4">
                <Breadcrumb className="text-white/80">
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="/" asChild>
                        <Link to="/">Inicio</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink href="/servicios" asChild>
                        <Link to="/servicios">Servicios</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Traslados</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                Traslados Privados en Suiza
              </h1>
              
              <p className="text-xl md:text-2xl max-w-3xl">
                Viaja con estilo y comodidad entre aeropuertos, ciudades y atracciones con nuestro servicio de traslado privado.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Columna de información */}
            <div className="lg:col-span-2 space-y-12">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                variants={fadeIn}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <h2 className="text-2xl font-bold mb-4">Nuestros Servicios de Traslado</h2>
                <p className="text-gray-700 mb-6">
                  Descubre Suiza ofrece servicios de traslado privados de alta calidad para asegurar que tu viaje por Suiza sea lo más cómodo y sin complicaciones posible. Ya sea que necesites un traslado desde el aeropuerto, entre ciudades o un servicio de chófer para todo el día, nuestro equipo de conductores profesionales está listo para brindarte un servicio excepcional.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-3">
                      <div className="bg-red-50 p-2 rounded-full mr-3">
                        <Plane className="h-5 w-5 text-red-600" />
                      </div>
                      <h3 className="font-bold">Traslados desde Aeropuertos</h3>
                    </div>
                    <p className="text-gray-700 text-sm">
                      Servicio puerta a puerta desde cualquier aeropuerto suizo hasta tu hotel o residencia. Incluye monitoreo de vuelos y espera por retrasos sin cargo adicional.
                    </p>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-3">
                      <div className="bg-red-50 p-2 rounded-full mr-3">
                        <Car className="h-5 w-5 text-red-600" />
                      </div>
                      <h3 className="font-bold">Traslados entre Ciudades</h3>
                    </div>
                    <p className="text-gray-700 text-sm">
                      Viaja cómodamente entre las principales ciudades suizas con nuestros vehículos de lujo. Posibilidad de hacer paradas turísticas en el camino.
                    </p>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3">Tipos de Vehículos</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  <div className="border rounded-lg overflow-hidden">
                    <div className="aspect-w-16 aspect-h-9">
                      <AspectRatio ratio={16/9} className="bg-gray-100">
                        <img 
                          src="/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png" 
                          alt="Sedan de lujo" 
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold">Sedan de Lujo</h4>
                      <p className="text-sm text-gray-600">Hasta 3 pasajeros</p>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg overflow-hidden">
                    <AspectRatio ratio={16/9} className="bg-gray-100">
                      <img 
                        src="/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png" 
                        alt="SUV Premium" 
                        className="object-cover w-full h-full"
                      />
                    </AspectRatio>
                    <div className="p-3">
                      <h4 className="font-semibold">SUV Premium</h4>
                      <p className="text-sm text-gray-600">Hasta 4 pasajeros</p>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg overflow-hidden">
                    <AspectRatio ratio={16/9} className="bg-gray-100">
                      <img 
                        src="/lovable-uploads/86b75341-41fc-4085-8bc6-383fb6a3305b.png" 
                        alt="Van de Lujo" 
                        className="object-cover w-full h-full"
                      />
                    </AspectRatio>
                    <div className="p-3">
                      <h4 className="font-semibold">Van de Lujo</h4>
                      <p className="text-sm text-gray-600">Hasta 7 pasajeros</p>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3">Por qué elegirnos</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex flex-col items-center text-center p-3">
                    <div className="bg-gray-100 rounded-full p-3 mb-2">
                      <Clock className="h-5 w-5 text-red-600" />
                    </div>
                    <h4 className="font-medium text-sm">Puntualidad</h4>
                  </div>
                  
                  <div className="flex flex-col items-center text-center p-3">
                    <div className="bg-gray-100 rounded-full p-3 mb-2">
                      <Shield className="h-5 w-5 text-red-600" />
                    </div>
                    <h4 className="font-medium text-sm">Seguridad</h4>
                  </div>
                  
                  <div className="flex flex-col items-center text-center p-3">
                    <div className="bg-gray-100 rounded-full p-3 mb-2">
                      <ThumbsUp className="h-5 w-5 text-red-600" />
                    </div>
                    <h4 className="font-medium text-sm">Confort</h4>
                  </div>
                  
                  <div className="flex flex-col items-center text-center p-3">
                    <div className="bg-gray-100 rounded-full p-3 mb-2">
                      <DollarSign className="h-5 w-5 text-red-600" />
                    </div>
                    <h4 className="font-medium text-sm">Precio Fijo</h4>
                  </div>
                </div>
              </motion.div>
              
              {/* Testimonios */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                variants={fadeIn}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <h2 className="text-2xl font-bold mb-6">Lo que dicen nuestros clientes</h2>
                
                <div className="space-y-6">
                  <div className="border-l-4 border-red-500 pl-4">
                    <p className="italic text-gray-700 mb-2">
                      "El servicio de traslado fue perfecto. El conductor llegó puntualmente al aeropuerto, nos ayudó con el equipaje y el coche era muy cómodo. Definitivamente volveré a utilizar este servicio en mi próxima visita a Suiza."
                    </p>
                    <p className="font-semibold">María L. - Madrid, España</p>
                  </div>
                  
                  <div className="border-l-4 border-red-500 pl-4">
                    <p className="italic text-gray-700 mb-2">
                      "Utilizamos el servicio de traslado entre Zurich y Lucerna con paradas turísticas. El conductor era muy conocedor de la zona y nos mostró lugares que no habríamos descubierto por nuestra cuenta. Una experiencia excelente."
                    </p>
                    <p className="font-semibold">John D. - Chicago, EE.UU.</p>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Columna lateral - Información y Contacto */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeIn}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg shadow-md p-6 mb-6"
                >
                  <h3 className="text-xl font-bold mb-4">Solicita tu Traslado</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Tipo de Traslado</label>
                      <select className="w-full border rounded-md px-3 py-2">
                        <option>Aeropuerto al Hotel</option>
                        <option>Hotel al Aeropuerto</option>
                        <option>Entre Ciudades</option>
                        <option>Por Horas</option>
                      </select>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Fecha</label>
                        <input type="date" className="w-full border rounded-md px-3 py-2" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Pasajeros</label>
                        <select className="w-full border rounded-md px-3 py-2">
                          {[1, 2, 3, 4, 5, 6, 7].map(num => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-red-600 hover:bg-red-700">
                      Solicitar Presupuesto
                    </Button>
                  </form>
                </motion.div>
                
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeIn}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  <h3 className="text-xl font-bold mb-4">Nuestras Garantías</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                      <span className="text-gray-700">Monitoreo de vuelos en tiempo real</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                      <span className="text-gray-700">Espera de 60 minutos sin cargo adicional</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                      <span className="text-gray-700">Cancelación gratuita hasta 24h antes</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                      <span className="text-gray-700">Conductores profesionales multilingües</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                      <span className="text-gray-700">Vehículos premium con WiFi gratuito</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
          
          {/* Llamada a la acción */}
          <div className="mt-16 bg-red-600 text-white rounded-xl p-8">
            <ServicesCTA />
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default Traslados;
