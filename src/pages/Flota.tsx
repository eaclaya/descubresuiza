
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Car, Users, Map, Shield, Star, CheckCircle } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";

const Flota = () => {
  const vehicles = [
    {
      id: "mercedes-benz-v-class",
      name: "Mercedes-Benz V-Class",
      description: "Vehículo de lujo con capacidad para hasta 7 pasajeros, ideal para grupos pequeños y medianos.",
      image: "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
      capacity: 7,
      features: [
        "Asientos de cuero confortables",
        "Climatización individual",
        "Espacio amplio para equipaje",
        "Wifi a bordo",
        "Botella de agua de cortesía"
      ]
    },
    {
      id: "mercedes-benz-sprinter",
      name: "Mercedes-Benz Sprinter",
      description: "Vehículo espacioso con capacidad para hasta 17 pasajeros, perfecto para grupos grandes.",
      image: "/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png",
      capacity: 17,
      features: [
        "Asientos reclinables",
        "Sistema de sonido premium",
        "Climatización individual",
        "Espacio amplio para equipaje",
        "Wifi a bordo"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Nuestra Flota de Vehículos | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Conoce nuestra flota de vehículos de lujo para tus tours privados en Suiza. Mercedes-Benz V-Class y Sprinter con todas las comodidades." 
        />
        <link rel="canonical" href="https://descubresuiza.com/flota" />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-red-600">Nuestra Flota de Vehículos</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Viaja con estilo y comodidad en nuestros vehículos de lujo, especialmente seleccionados para brindarte una experiencia premium durante tu recorrido por Suiza.
            </p>
          </div>
          
          {/* Fleet Intro */}
          <section className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-4">Vehículos premium para tus tours privados</h2>
                <p className="text-gray-700 mb-4">
                  En Descubre Suiza, entendemos que la comodidad durante el viaje es tan importante como los destinos que visitarás. Por eso, contamos con una flota de vehículos Mercedes-Benz de alta gama, equipados con todas las comodidades para garantizar un viaje placentero.
                </p>
                <p className="text-gray-700 mb-6">
                  Nuestros conductores profesionales te llevarán con seguridad a cada destino, permitiéndote relajarte y disfrutar del paisaje mientras te desplazas entre las maravillas de Suiza.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Shield className="text-red-600 h-5 w-5" />
                    <span className="text-sm">Seguridad garantizada</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="text-red-600 h-5 w-5" />
                    <span className="text-sm">Confort premium</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Map className="text-red-600 h-5 w-5" />
                    <span className="text-sm">Conductores expertos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-red-600 h-5 w-5" />
                    <span className="text-sm">Mantenimiento riguroso</span>
                  </div>
                </div>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Link to="/tours/personalizado">Solicitar tour privado</Link>
                </Button>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src="/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png" 
                  alt="Mercedes-Benz de nuestra flota" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </section>
          
          {/* Vehicle Cards */}
          <section>
            <h2 className="text-2xl font-bold mb-8 text-center">Nuestros Vehículos</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {vehicles.map((vehicle) => (
                <motion.div 
                  key={vehicle.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={vehicle.image} 
                      alt={vehicle.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">{vehicle.name}</h3>
                      <div className="flex items-center bg-red-50 text-red-600 px-3 py-1 rounded-full">
                        <Users className="h-4 w-4 mr-1" />
                        <span className="text-sm font-medium">Hasta {vehicle.capacity} pasajeros</span>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-6">{vehicle.description}</p>
                    <h4 className="font-semibold mb-3">Características:</h4>
                    <ul className="grid grid-cols-1 gap-2 mb-6">
                      {vehicle.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline" className="w-full border-red-600 text-red-600 hover:bg-red-50">
                      <Car className="mr-2 h-4 w-4" />
                      <Link to="/tours/personalizado" className="w-full">Reservar con este vehículo</Link>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
          
          {/* Fleet CTA Section */}
          <section className="mt-16 bg-gray-50 p-8 rounded-xl">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">¿Necesitas un vehículo especial para tu grupo?</h2>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Si tu grupo tiene necesidades específicas o prefieres otro tipo de vehículo, contáctanos para discutir opciones adicionales. Podemos personalizar el transporte según tus requerimientos.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Link to="/contacto">Contactar</Link>
                </Button>
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                  <Link to="/tours">Ver tours disponibles</Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Flota;
