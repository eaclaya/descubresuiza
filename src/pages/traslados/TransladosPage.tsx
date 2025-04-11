
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { MapPin, Car, Calendar, CheckCircle, Clock, Users, Building, CreditCard, Shield } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import ImageWithFallback from "@/components/ImageWithFallback";

type VehicleType = {
  id: string;
  name: string;
  passengers: number;
  image: string;
  price: number;
  features: string[];
}

const TransladosPage = () => {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  const vehicleTypes: VehicleType[] = [
    {
      id: "sedan",
      name: "Mercedes-Benz Clase E",
      passengers: 3,
      image: "/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png",
      price: 120,
      features: ["WiFi gratuito", "Agua embotellada", "Maletero espacioso", "Conductor profesional"]
    },
    {
      id: "van",
      name: "Mercedes-Benz Vito",
      passengers: 7,
      image: "/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png",
      price: 220,
      features: ["WiFi gratuito", "Agua embotellada", "Espacio para equipaje", "Asientos reclinables", "Conductor profesional"]
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "Puntualidad Garantizada",
      description: "Nuestros conductores son rigurosamente puntuales. En caso de retraso de vuelo, monitoreamos su llegada y ajustamos el horario sin costo adicional."
    },
    {
      icon: Users,
      title: "Conductores Profesionales",
      description: "Todos nuestros conductores son bilingües (español/inglés), profesionales y conocen perfectamente las rutas y sitios de interés en Suiza."
    },
    {
      icon: Building,
      title: "Servicio Puerta a Puerta",
      description: "Te recogemos donde lo necesites y te llevamos exactamente a tu destino, sin paradas intermedias ni esperas."
    },
    {
      icon: CreditCard,
      title: "Precio Transparente",
      description: "Nuestras tarifas son todo incluido, sin sorpresas ni costos ocultos. El precio que ves es el precio final."
    },
    {
      icon: Shield,
      title: "Seguridad Garantizada",
      description: "Vehículos de alta gama con los más altos estándares de seguridad y mantenimiento regular."
    }
  ];

  const destinations = [
    { from: "Aeropuerto de Zúrich", to: "Centro de Zúrich", price: 120 },
    { from: "Aeropuerto de Zúrich", to: "Lucerna", price: 290 },
    { from: "Aeropuerto de Zúrich", to: "Interlaken", price: 480 },
    { from: "Zúrich", to: "Lucerna", price: 280 },
    { from: "Zúrich", to: "Berna", price: 390 },
    { from: "Zúrich", to: "Interlaken", price: 450 }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>Servicio de Traslados en Suiza | Transporte Privado | Descubre Suiza</title>
        <meta name="description" content="Servicios exclusivos de traslados en Suiza ✓ Aeropuerto-hotel ✓ Entre ciudades ✓ Conductores profesionales bilingües ✓ Vehículos de lujo Mercedes-Benz ✓ Precio fijo sin sorpresas" />
        <meta name="keywords" content="traslados suiza, transfer aeropuerto zurich, transporte privado suiza, taxi aeropuerto suiza, transfer vip suiza" />
        <link rel="canonical" href="https://descubresuiza.com/servicios/traslados" />
        
        {/* Open Graph Tags para compartir en redes sociales */}
        <meta property="og:title" content="Servicio de Traslados en Suiza | Transporte Privado | Descubre Suiza" />
        <meta property="og:description" content="Servicios exclusivos de traslados en Suiza entre el aeropuerto y hoteles o entre ciudades. Conductores profesionales bilingües, vehículos de lujo Mercedes-Benz y precio fijo sin sorpresas." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/servicios/traslados" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Servicio de Traslados en Suiza | Transporte Privado | Descubre Suiza" />
        <meta name="twitter:description" content="Servicios exclusivos de traslados en Suiza entre aeropuerto y hoteles o entre ciudades. Conductores bilingües y vehículos de lujo." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/servicios/traslados" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/services/transfers" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/dienstleistungen/transfers" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/services/transferts" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/servicios/traslados" />
      </Helmet>
      
      <Header />
      <SwissProgressBar />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-red-700 to-red-900 py-16 md:py-24 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4">
                TRANSPORTE PREMIUM
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Servicio de Traslados Privados en Suiza</h1>
              <p className="text-lg md:text-xl mb-8 text-white/90">
                La forma más cómoda y elegante de desplazarte por Suiza. Vehículos de lujo con conductores profesionales que conocen cada rincón del país.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="bg-white text-red-700 hover:bg-red-50">
                  <Link to="#reservar">Reservar Ahora</Link>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                  <Link to="#info">Más Información</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section id="reservar" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Reserva en Minutos
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Planifica Tu Traslado
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Completa el formulario a continuación para recibir una cotización personalizada 
                para tu traslado en Suiza. Confirmamos todas las solicitudes en menos de 24 horas.
              </p>
            </motion.div>
            
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="fromLocation">Origen</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="fromLocation"
                      className="pl-10" 
                      placeholder="Aeropuerto de Zúrich, hotel, etc." 
                      value={fromLocation}
                      onChange={(e) => setFromLocation(e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="toLocation">Destino</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="toLocation"
                      className="pl-10" 
                      placeholder="Nombre del hotel, dirección, etc." 
                      value={toLocation}
                      onChange={(e) => setToLocation(e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="date">Fecha y Hora</Label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="date"
                      className="pl-10" 
                      type="datetime-local" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="passengers">Pasajeros</Label>
                  <div className="relative mt-1">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="passengers"
                      className="pl-10" 
                      type="number" 
                      min="1" 
                      max="7" 
                      value={passengers}
                      onChange={(e) => setPassengers(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  <Car className="mr-2 h-4 w-4" />
                  Solicitar Cotización
                </Button>
                <p className="text-sm text-center text-gray-500 mt-3">
                  Te responderemos con la cotización en menos de 24 horas
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vehicles Section */}
        <section id="vehiculos" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Flota Premium
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Nuestros Vehículos de Traslado
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Viaja con estilo y confort en nuestra moderna flota de vehículos Mercedes-Benz, 
                equipados con todas las comodidades para tu traslado por Suiza.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {vehicleTypes.map((vehicle) => (
                <motion.div
                  key={vehicle.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-xl overflow-hidden shadow-md"
                >
                  <div className="aspect-video w-full overflow-hidden">
                    <ImageWithFallback 
                      src={vehicle.image} 
                      alt={`Vehículo ${vehicle.name} para traslados en Suiza`}
                      className="w-full h-full object-cover"
                      fallbackSrc="/placeholder.svg"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-800">{vehicle.name}</h3>
                      <div className="flex items-center text-gray-600">
                        <Users className="mr-1 h-4 w-4" />
                        <span>Hasta {vehicle.passengers} pasajeros</span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-2">Características del vehículo:</p>
                      <ul className="space-y-2">
                        {vehicle.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="text-red-600 font-bold">
                        Desde CHF {vehicle.price}
                        <span className="text-sm text-gray-500 font-normal"> / trayecto</span>
                      </div>
                      <Button asChild className="bg-red-600 hover:bg-red-700">
                        <Link to="#reservar">Reservar</Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-10">
              <Button asChild variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                <Link to="/flota">Ver Toda Nuestra Flota</Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section id="info" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Por Qué Elegirnos
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Ventajas de Nuestro Servicio de Traslados
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Ofrecemos un servicio de primera clase con atención al detalle, 
                para que tu experiencia de traslado sea tan especial como el resto de tu viaje.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="bg-red-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
        
        {/* Popular Routes Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Rutas Populares
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Destinos Frecuentes
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Precios de referencia para los traslados más solicitados. 
                Para otras rutas, por favor solicita una cotización personalizada.
              </p>
            </motion.div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg overflow-hidden shadow-md">
                <thead className="bg-red-600 text-white">
                  <tr>
                    <th className="px-6 py-3 text-left">Origen</th>
                    <th className="px-6 py-3 text-left">Destino</th>
                    <th className="px-6 py-3 text-left">Precio desde</th>
                    <th className="px-6 py-3 text-left"></th>
                  </tr>
                </thead>
                <tbody>
                  {destinations.map((destination, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4">{destination.from}</td>
                      <td className="px-6 py-4">{destination.to}</td>
                      <td className="px-6 py-4 font-semibold">CHF {destination.price}</td>
                      <td className="px-6 py-4 text-right">
                        <Button asChild size="sm" className="bg-red-600 hover:bg-red-700">
                          <Link to="#reservar">Reservar</Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="text-center mt-8 text-gray-600">
              <p className="text-sm">* Los precios son por vehículo (no por persona) e incluyen todos los impuestos y tasas.</p>
              <p className="text-sm mt-1">* Para grupos grandes o necesidades especiales, contáctanos para una cotización a medida.</p>
            </div>
          </div>
        </section>
        
        {/* FAQ Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Preguntas Frecuentes
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Todo lo que Necesitas Saber
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Resolvemos tus dudas sobre nuestro servicio de traslados en Suiza
              </p>
            </motion.div>
            
            <div className="max-w-3xl mx-auto space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>¿Cómo funciona el servicio de recogida en el aeropuerto?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Nuestro conductor te esperará en la zona de llegadas con un cartel con tu nombre.
                    Monitorizamos el estado de tu vuelo para ajustar el horario en caso de retrasos sin 
                    coste adicional. Te ayudará con el equipaje y te acompañará hasta el vehículo.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>¿Qué pasa si mi vuelo se retrasa?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    No te preocupes, monitoreamos el estado de todos los vuelos. Nuestro conductor 
                    ajustará el horario según la nueva hora de llegada sin coste adicional. El tiempo
                    de espera está incluido en el precio.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>¿Cuánto equipaje puedo llevar?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    El espacio para equipaje depende del vehículo seleccionado. Como referencia, 
                    nuestro sedán Mercedes-Benz Clase E puede acomodar hasta 3 maletas grandes y 
                    equipaje de mano. La Mercedes-Benz Vito puede llevar hasta 7 maletas grandes.
                    Para necesidades especiales (equipos deportivos, etc.), por favor indícalo al reservar.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>¿Los conductores hablan español?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Sí, todos nuestros conductores hablan español e inglés. También contamos con
                    conductores que dominan otros idiomas como francés, italiano o alemán.
                    Si necesitas un idioma específico, indícalo al realizar tu reserva.
                  </p>
                </CardContent>
              </Card>
              
              <div className="text-center pt-6">
                <Button asChild className="bg-red-600 hover:bg-red-700">
                  <Link to="/faq">Ver Más Preguntas Frecuentes</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-red-700 to-red-900 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para Viajar con Comodidad y Estilo?</h2>
              <p className="text-lg mb-8 text-white/90">
                Reserva tu traslado privado ahora y disfruta de un servicio exclusivo y personalizado 
                durante tu estancia en Suiza. Viaja sin preocupaciones.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild className="bg-white text-red-700 hover:bg-red-50">
                  <Link to="#reservar">Reservar Traslado</Link>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                  <Link to="/contacto">Contactar con Nosotros</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default TransladosPage;
