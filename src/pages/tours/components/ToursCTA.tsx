
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Heart, Clock, Map, Mail } from "lucide-react";

export const ToursCTA = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setEmail('');
    // Implementación real de suscripción se haría aquí
  };
  
  const benefits = [
    { 
      icon: <Calendar className="h-6 w-6 text-red-500" />, 
      title: "Tours flexibles", 
      text: "Fechas adaptables a tu itinerario de viaje" 
    },
    { 
      icon: <Heart className="h-6 w-6 text-red-500" />, 
      title: "Experiencia única", 
      text: "Recorridos personalizados según tus intereses" 
    },
    { 
      icon: <Clock className="h-6 w-6 text-red-500" />, 
      title: "Tiempo optimizado", 
      text: "Aprovecha al máximo cada minuto en Suiza" 
    },
    { 
      icon: <Map className="h-6 w-6 text-red-500" />, 
      title: "Destinos exclusivos", 
      text: "Visita lugares fuera de las rutas turísticas" 
    }
  ];
  
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-red-50 opacity-70 -z-10"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent"></div>
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Vive la experiencia suiza definitiva
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 max-w-xl">
              Disfruta de tours diseñados por expertos locales que conocen cada rincón de Suiza. 
              Nuestras experiencias destacan por la personalización, atención al detalle y 
              momentos exclusivos que no encontrarás en ningún otro lugar.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 mb-10">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="flex-shrink-0 bg-red-100 rounded-full p-3">
                    {benefit.icon}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">{benefit.title}</h3>
                    <p className="text-gray-600 mt-1">{benefit.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-red-600 hover:bg-red-700 shadow-md font-medium"
              >
                <Link to="/contacto">Contáctanos ahora</Link>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-red-600 text-red-600 hover:bg-red-50 font-medium"
              >
                <Link to="/sobre-nosotros">Conoce más sobre nosotros</Link>
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white rounded-xl shadow-xl p-8 relative z-10 border border-gray-100"
          >
            <div className="absolute top-0 right-0 -mt-6 -mr-6">
              <div className="bg-red-600 rounded-full h-16 w-16 flex items-center justify-center transform rotate-12 shadow-lg">
                <span className="text-white font-bold text-lg">10%</span>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Obtén un 10% de descuento</h3>
            <p className="text-gray-600 mb-6">Suscríbete a nuestra newsletter y recibe ofertas exclusivas para tu próximo viaje a Suiza.</p>
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 font-medium text-base"
                  size="lg"
                >
                  Suscribirme y recibir descuentos
                </Button>
                
                <p className="text-xs text-gray-500 text-center">
                  Al suscribirte, aceptas recibir correos con ofertas y noticias de Descubre Suiza.
                </p>
              </form>
            ) : (
              <div className="py-8 text-center bg-green-50 rounded-lg">
                <svg className="mx-auto h-12 w-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <h3 className="mt-2 text-lg font-medium text-gray-900">¡Gracias por suscribirte!</h3>
                <p className="mt-1 text-gray-600">Te hemos enviado un correo de confirmación.</p>
                <Button 
                  className="mt-4 bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() => setIsSubmitted(false)}
                >
                  Volver
                </Button>
              </div>
            )}
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center">
                  <svg className="h-5 w-5 text-green-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                  <span>Pago seguro</span>
                </div>
                <div className="flex items-center">
                  <svg className="h-5 w-5 text-green-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  <span>Soporte 24/7</span>
                </div>
                <div className="flex items-center">
                  <svg className="h-5 w-5 text-green-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z"></path>
                  </svg>
                  <span>Cancelación gratuita</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
