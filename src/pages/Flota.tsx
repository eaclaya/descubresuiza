
import React from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { FleetSection } from "@/components/FleetSection";

const Flota = () => {
  const fleetCategories = [
    { id: "luxury", name: "Vehículos de Lujo" },
    { id: "vans", name: "Minivans" },
    { id: "buses", name: "Autocares" },
  ];

  const fleetVehicles = {
    luxury: [
      {
        id: "mercedes-s",
        name: "Mercedes Clase S",
        image: "/lovable-uploads/580a6fda-cb7f-4aa5-91d2-9deb817528f0.png",
        description: "Lujo y confort para hasta 3 pasajeros. Ideal para traslados VIP y recorridos privados por la ciudad.",
        capacity: "3 pasajeros",
        features: ["Asientos de cuero", "WiFi a bordo", "Minibar", "Climatización individual"]
      },
      {
        id: "bmw-7",
        name: "BMW Serie 7",
        image: "/lovable-uploads/0f0edc74-0995-4a49-8cd0-245b2f5945fd.png",
        description: "Elegancia y tecnología de vanguardia para sus traslados exclusivos por Suiza.",
        capacity: "3 pasajeros",
        features: ["Sistema de entretenimiento", "Asientos calefactados", "WiFi gratuito", "Cargadores USB"]
      }
    ],
    vans: [
      {
        id: "mercedes-v",
        name: "Mercedes Clase V",
        image: "/lovable-uploads/b9a78f74-eda7-44ce-9086-f969292e4dd1.png",
        description: "Espacio y comodidad para grupos pequeños o familias que desean explorar Suiza.",
        capacity: "7 pasajeros",
        features: ["Amplio espacio para equipaje", "Asientos reclinables", "WiFi a bordo", "Climatización tri-zona"]
      },
      {
        id: "vw-caravelle",
        name: "Volkswagen Caravelle",
        image: "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",
        description: "La combinación perfecta de confort y funcionalidad para sus traslados grupales.",
        capacity: "8 pasajeros",
        features: ["Gran capacidad de equipaje", "Configuración flexible de asientos", "Climatizador", "Sistema multimedia"]
      }
    ],
    buses: [
      {
        id: "mercedes-sprinter",
        name: "Mercedes Sprinter",
        image: "/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png",
        description: "La solución ideal para grupos medianos que desean viajar juntos con total comodidad.",
        capacity: "16 pasajeros",
        features: ["Asientos reclinables", "Aire acondicionado", "Sistema de audio", "Maletero amplio"]
      },
      {
        id: "iveco-coach",
        name: "Iveco Tourys",
        image: "/lovable-uploads/73d17189-e053-4a89-b3bb-d15935eb6052.png",
        description: "Autocar de tamaño medio con todas las comodidades para grupos turísticos.",
        capacity: "22 pasajeros",
        features: ["WiFi gratuito", "Asientos confortables", "Aire acondicionado", "Pantallas individuales"]
      }
    ]
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <Helmet>
        <title>Nuestra Flota | Descubre Suiza</title>
        <meta name="description" content="Conoce nuestra exclusiva flota de vehículos para tus traslados y tours en Suiza. Vehículos de lujo, minivans y autocares equipados con la última tecnología." />
      </Helmet>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Nuestra Flota</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Descubre nuestra selección de vehículos premium para hacer de tu experiencia en Suiza algo inolvidable. Todos nuestros vehículos son de última generación y están equipados con la mejor tecnología para garantizar tu comodidad y seguridad.
        </p>
      </div>

      <Tabs defaultValue="luxury" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          {fleetCategories.map(category => (
            <TabsTrigger key={category.id} value={category.id}>{category.name}</TabsTrigger>
          ))}
        </TabsList>
        
        {Object.entries(fleetVehicles).map(([categoryId, vehicles]) => (
          <TabsContent key={categoryId} value={categoryId}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {vehicles.map(vehicle => (
                <Card key={vehicle.id} className="overflow-hidden border-2 hover:border-red-600 transition-all">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold mb-2">{vehicle.name}</h3>
                      <p className="text-gray-600 mb-4">{vehicle.description}</p>
                      <p className="font-semibold mb-2">Capacidad: {vehicle.capacity}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Características:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {vehicle.features.map((feature, index) => (
                          <li key={index} className="text-gray-600">{feature}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button className="mt-6 w-full">Consultar Disponibilidad</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="mt-16">
        <FleetSection />
      </div>
      
      <div className="mt-16 bg-gray-50 p-8 rounded-xl">
        <h2 className="text-3xl font-bold mb-4 text-center">¿Necesitas un Vehículo Específico?</h2>
        <p className="text-center text-lg mb-6">
          Si no encuentras el vehículo que necesitas o tienes requisitos especiales, no dudes en contactarnos.
          Podemos proporcionarte opciones personalizadas para satisfacer tus necesidades.
        </p>
        <div className="flex justify-center">
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            Contactar para Opciones Personalizadas
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Flota;
