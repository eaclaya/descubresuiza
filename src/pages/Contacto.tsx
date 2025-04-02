
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, Send, User, Calendar } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import { useToast } from "@/components/ui/use-toast";

const Contacto = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const { toast } = useToast();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send the form data to a server
    setFormSubmitted(true);
    
    toast({
      title: "Mensaje enviado",
      description: "Nos pondremos en contacto contigo lo antes posible",
      variant: "default",
    });
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormSubmitted(false);
      (e.target as HTMLFormElement).reset();
    }, 3000);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Contacto | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Contáctanos para planificar tu viaje a Suiza o resolver cualquier duda sobre nuestros tours y servicios. Estamos aquí para ayudarte." 
        />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-red-600 mb-4">Contacta con nosotros</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Estamos aquí para resolver todas tus dudas sobre nuestros tours por Suiza. Nuestro equipo de expertos te ayudará a planificar el viaje perfecto.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">Envíanos un mensaje</h2>
                  {formSubmitted ? (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg mb-4">
                      <p className="font-medium">¡Mensaje enviado con éxito!</p>
                      <p className="text-sm">Nos pondremos en contacto contigo lo antes posible.</p>
                    </div>
                  ) : null}
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            id="nombre"
                            required
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                            placeholder="Tu nombre"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="email"
                            id="email"
                            required
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                            placeholder="tu@email.com"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">Teléfono (opcional)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Phone className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="tel"
                            id="telefono"
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                            placeholder="+34 600 000 000"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="fecha" className="block text-sm font-medium text-gray-700 mb-1">Fecha aproximada de viaje</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            id="fecha"
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                            placeholder="Mes / Año"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="tour" className="block text-sm font-medium text-gray-700 mb-1">Tour de interés</label>
                      <select
                        id="tour"
                        className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                      >
                        <option value="">Selecciona un tour</option>
                        <option value="suiza-esencial">Suiza Esencial</option>
                        <option value="suiza-panoramica">Suiza Panorámica</option>
                        <option value="gran-tour-suizo">Gran Tour Suizo</option>
                        <option value="aventura-alpina">Aventura Alpina</option>
                        <option value="invierno-magico">Invierno Mágico</option>
                        <option value="tour-personalizado">Tour Personalizado</option>
                      </select>
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                      <textarea
                        id="mensaje"
                        rows={4}
                        required
                        className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                        placeholder="¿En qué podemos ayudarte?"
                      ></textarea>
                    </div>
                    
                    <div className="flex items-start mb-6">
                      <div className="flex items-center h-5">
                        <input
                          id="terminos"
                          type="checkbox"
                          required
                          className="focus:ring-red-500 h-4 w-4 text-red-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor="terminos" className="text-gray-600">
                          Acepto la <a href="#" className="text-red-600 hover:underline">política de privacidad</a> y el tratamiento de mis datos
                        </label>
                      </div>
                    </div>
                    
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-3 flex items-center justify-center">
                      <Send className="mr-2 h-5 w-5" />
                      Enviar mensaje
                    </Button>
                  </form>
                </div>
              </div>
              
              <div>
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">Información de contacto</h2>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Teléfono</h3>
                        <p className="text-gray-600">Lunes a Viernes: 9:00 - 18:00</p>
                        <a href="tel:+41123456789" className="text-red-600 hover:underline font-medium">+41 123 456 789</a>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Email</h3>
                        <p className="text-gray-600">Respondemos en 24-48h</p>
                        <a href="mailto:info@descubresuiza.com" className="text-red-600 hover:underline font-medium">info@descubresuiza.com</a>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Oficina central</h3>
                        <p className="text-gray-600">Bahnhofstrasse 25</p>
                        <p className="text-gray-600">8001 Zürich, Suiza</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Horario de atención</h3>
                        <p className="text-gray-600">Lunes a Viernes: 9:00 - 18:00</p>
                        <p className="text-gray-600">Sábados: 10:00 - 14:00 (CET)</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2702.0969400412136!2d8.536984712502773!3d47.37276127125445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900a08cc0e6e51%3A0xf5c698b65f8c52a7!2sBahnhofstrasse%2C%208001%20Z%C3%BCrich%2C%20Switzerland!5e0!3m2!1sen!2suk!4v1680179339918!5m2!1sen!2suk" 
                    width="100%" 
                    height="300" 
                    style={{ border: 0 }} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de nuestra oficina central"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contacto;
