import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Car, Clock, MapPin, CreditCard, PhoneCall, Check } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";

const TrasladosPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Servicio de Traslados Privados en Suiza | Descubre Suiza</title>
        <meta name="description" content="Traslados privados desde y hacia aeropuertos, estaciones de tren y hoteles en Suiza. Reserva tu transporte de lujo con conductores profesionales y vehículos de alta gama." />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-red-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
                Servicio Premium
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Traslados Privados en Suiza</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Disfruta de un servicio de traslados privados de lujo en Suiza con conductores profesionales y vehículos de alta gama. Traslados desde y hacia aeropuertos, estaciones de tren y hoteles.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="/lovable-uploads/499a954a-f96d-499d-9299-859599a69439.jpg" 
                  alt="Traslado privado en Suiza" 
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3">Traslados exclusivos con confort y seguridad</h2>
                  <p className="text-gray-600">
                    Nuestro servicio de traslados privados te ofrece la máxima comodidad y seguridad en tus desplazamientos por Suiza. Conductores profesionales, vehículos de lujo y atención personalizada para que disfrutes de un viaje sin preocupaciones.
                  </p>
                </div>
                
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Clock className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Puntualidad garantizada</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Car className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Vehículos de lujo</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Tarifas transparentes</span>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                    <Link to="/contacto" className="w-full">Reservar traslado</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Nuestros Servicios de Traslado</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Ofrecemos una amplia gama de servicios de traslado para adaptarnos a tus necesidades. Todos nuestros servicios incluyen chófer profesional y seguro de viaje.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Airport Transfer */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Traslado Aeropuerto</h3>
                    <p className="text-gray-500 mt-1">Desde y hacia cualquier aeropuerto suizo</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Recepción en el aeropuerto</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Asistencia con el equipaje</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Monitoreo de vuelos</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Traslado directo a tu destino</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Reservar ahora</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* City Transfer */}
              <Card className="border-2 border-red-600 relative hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 right-0 transform -translate-y-1/2 flex justify-center">
                  <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Más popular
                  </span>
                </div>
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Traslado en Ciudad</h3>
                    <p className="text-gray-500 mt-1">Traslados privados dentro de las principales ciudades suizas</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Traslados puerta a puerta</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Vehículos de lujo con WiFi</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Conductor profesional bilingüe</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Disponibilidad 24/7</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Reservar ahora</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Intercity Transfer */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Traslado Interurbano</h3>
                    <p className="text-gray-500 mt-1">Viaja entre ciudades con total comodidad</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Traslados a medida</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Paradas personalizadas</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Agua y snacks a bordo</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Máxima flexibilidad</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Reservar ahora</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">¿Por qué elegirnos?</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Descubre las ventajas de viajar con nuestro servicio de traslados privados en Suiza.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Car className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Vehículos de Lujo</h3>
                <p className="text-gray-600">
                  Nuestra flota de vehículos de alta gama te ofrece el máximo confort y estilo en tus traslados.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Puntualidad Garantizada</h3>
                <p className="text-gray-600">
                  Nos comprometemos a llegar a tiempo a cada traslado, para que no tengas que preocuparte por nada.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <PhoneCall className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Atención Personalizada</h3>
                <p className="text-gray-600">
                  Nuestro equipo está disponible 24/7 para atender tus necesidades y ofrecerte un servicio a medida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">¿Listo para disfrutar de un traslado de lujo?</h2>
            <p className="mb-8 text-lg opacity-90">
              Reserva ahora tu traslado privado en Suiza y viaja con total comodidad y seguridad.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                <Link to="/contacto" className="w-full">Reservar traslado</Link>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-red-700 text-lg py-6">
                <Link to="/tours" className="w-full text-white">Ver todos los tours</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Preguntas Frecuentes</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Aquí respondemos algunas de las preguntas más comunes sobre nuestro servicio de traslados privados.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Cómo puedo reservar un traslado?</h3>
                <p className="text-gray-600">
                  Puedes reservar tu traslado a través de nuestro sitio web o contactando con nuestro equipo de atención al cliente.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Qué tipo de vehículos ofrecen?</h3>
                <p className="text-gray-600">
                  Disponemos de una amplia flota de vehículos de lujo, desde sedanes y SUVs hasta minibuses y limusinas.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Qué incluye el precio del traslado?</h3>
                <p className="text-gray-600">
                  El precio incluye el traslado, el chófer profesional, el seguro de viaje y todos los impuestos y peajes.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Qué ocurre si mi vuelo se retrasa?</h3>
                <p className="text-gray-600">
                  Monitorizamos los vuelos en tiempo real y ajustamos la hora de recogida en caso de retraso, sin coste adicional.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Puedo cancelar mi reserva?</h3>
                <p className="text-gray-600">
                  Sí, puedes cancelar tu reserva hasta 24 horas antes del traslado, con reembolso completo.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Ofrecen traslados a estaciones de tren?</h3>
                <p className="text-gray-600">
                  Sí, ofrecemos traslados desde y hacia las principales estaciones de tren de Suiza.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default TrasladosPage;
