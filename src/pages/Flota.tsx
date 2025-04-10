
import React from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Flota = () => {
  const vehicles = [
    {
      id: 1,
      name: "Mercedes-Benz Sprinter",
      description: "Vehículo espacioso para grupos de hasta 18 personas con máxima comodidad. Perfecto para tours grupales.",
      capacity: "Hasta 18 pasajeros",
      features: ["Aire acondicionado", "Wi-Fi a bordo", "Asientos reclinables", "Sistema de audio", "Espacio para equipaje"],
      image: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg"
    },
    {
      id: 2,
      name: "Mercedes-Benz Vito",
      description: "Vehículo versátil ideal para grupos pequeños o familias. Combina confort y elegancia.",
      capacity: "Hasta 8 pasajeros",
      features: ["Aire acondicionado", "Wi-Fi a bordo", "Asientos de cuero", "Privacidad", "Maletero espacioso"],
      image: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg"
    },
    {
      id: 3,
      name: "Mercedes-Benz Clase S",
      description: "Vehículo de lujo para experiencias VIP. La máxima expresión del confort y la elegancia en viajes privados.",
      capacity: "Hasta 4 pasajeros",
      features: ["Climatización de lujo", "Wi-Fi de alta velocidad", "Asientos con masaje", "Mini bar", "Aislamiento acústico premium"],
      image: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
    },
    {
      id: 4,
      name: "Tesla Model X",
      description: "Vehículo eléctrico de última generación para viajes sostenibles y de alto nivel. Tecnología y confort.",
      capacity: "Hasta 6 pasajeros",
      features: ["100% eléctrico", "Autopilot avanzado", "Pantalla táctil de 17\"", "Puertas Falcon Wing", "Carga rápida en paradas"],
      image: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
    }
  ];

  return (
    <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Nuestra Flota
        </h1>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          Disponemos de una flota moderna, segura y confortable para todos nuestros servicios de transporte y tours por Suiza.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {vehicles.map((vehicle) => (
          <Card key={vehicle.id} className="overflow-hidden group">
            <div className="relative">
              <AspectRatio ratio={16/9}>
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </AspectRatio>
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                  {vehicle.capacity}
                </span>
              </div>
            </div>
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{vehicle.name}</h3>
              <p className="text-gray-600 mb-4">{vehicle.description}</p>
              
              <h4 className="text-lg font-medium text-gray-800 mb-2">Características:</h4>
              <ul className="space-y-1 mb-6">
                {vehicle.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <span className="text-green-600 mr-2">✓</span> {feature}
                  </li>
                ))}
              </ul>
              
              <Link to="/contacto" className="inline-flex items-center text-red-600 font-medium">
                Consultar disponibilidad
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold text-center mb-6">¿Necesitas un vehículo específico?</h2>
        <p className="text-gray-600 text-center mb-8">
          Si necesitas un vehículo con características específicas o tienes requerimientos especiales,
          contáctanos para buscar las mejores opciones para tu viaje.
        </p>
        <div className="flex justify-center">
          <Link to="/contacto">
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              Contactar ahora
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Flota;
