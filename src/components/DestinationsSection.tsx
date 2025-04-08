
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ArrowUpRight, MapPin } from "lucide-react";
import ImageWithFallback from './ImageWithFallback';

const destinations = [
  {
    id: 'zurich',
    title: 'Zúrich',
    description: 'Descubre la ciudad más grande de Suiza con su mezcla perfecta de historia, cultura y modernidad.',
    image: '/lovable-uploads/8e88880f-0dee-4c96-86e3-3035dc71e32d.png', // Imagen característica de Zúrich
    tourPath: '/tours/zurich',
    location: 'Zúrich, Suiza'
  },
  {
    id: 'alpes',
    title: 'Alpes Suizos',
    description: 'Explora los majestuosos Alpes Suizos, con paisajes impresionantes, montañas nevadas y encantadores pueblos alpinos.',
    image: '/lovable-uploads/fd794002-121c-439b-ade9-bda9c734a8b3.png', // Imagen característica de los Alpes Suizos
    tourPath: '/tours/alpes',
    location: 'Alpes Suizos'
  },
  {
    id: 'appenzell',
    title: 'Appenzell',
    description: 'Visita esta región tradicional con sus coloridas casas, paisajes verdes ondulantes y auténticas tradiciones suizas.',
    image: '/lovable-uploads/4bbdf2a4-0694-4fb4-b75d-545d22f7b1c9.png', // Imagen característica de Appenzell
    tourPath: '/tours/appenzell',
    location: 'Appenzell, Suiza'
  },
  {
    id: 'interlaken',
    title: 'Interlaken',
    description: 'Explora este paraíso entre dos lagos, puerta de entrada a algunas de las experiencias más emocionantes en los Alpes.',
    image: '/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg', // Imagen característica de Interlaken
    tourPath: '/tours/pack',
    location: 'Interlaken, Suiza'
  },
  {
    id: 'jungfrau',
    title: 'Jungfrau',
    description: 'Visita la "Cima de Europa" con sus impresionantes vistas panorámicas desde una de las montañas más emblemáticas de Suiza.',
    image: '/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg', // Imagen característica de Jungfrau
    tourPath: '/tours/pack',
    location: 'Región de Jungfrau, Suiza'
  },
  {
    id: 'lucerna',
    title: 'Lucerna',
    description: 'Disfruta de esta pintoresca ciudad medieval junto al lago, con su famoso puente de madera y encantador casco antiguo.',
    image: '/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg', // Imagen característica de Lucerna
    tourPath: '/tours/pack',
    location: 'Lucerna, Suiza'
  }
];

const DestinationsSection = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Destinos Destacados en Suiza
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explora los lugares más emblemáticos de Suiza con nuestros tours personalizados y guías locales expertos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <Card 
              key={destination.id}
              className={`overflow-hidden transition-all duration-300 hover:shadow-lg ${
                hoveredCard === destination.id ? 'ring-2 ring-red-500 transform scale-[1.02]' : ''
              }`}
              onMouseEnter={() => setHoveredCard(destination.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative">
                <AspectRatio ratio={16 / 9}>
                  <ImageWithFallback
                    src={destination.image}
                    alt={`Imagen de ${destination.title}`}
                    className="object-cover w-full h-full rounded-t-lg"
                  />
                </AspectRatio>
                <div className="absolute bottom-3 left-3 bg-white/90 py-1 px-3 rounded-full flex items-center">
                  <MapPin className="w-4 h-4 text-red-600 mr-1" />
                  <span className="text-xs font-medium">{destination.location}</span>
                </div>
              </div>
                
              <CardHeader className="pb-2">
                <CardTitle className="text-xl">{destination.title}</CardTitle>
              </CardHeader>
                
              <CardContent className="pb-4">
                <p className="text-gray-600">{destination.description}</p>
              </CardContent>
                
              <CardFooter>
                <Button 
                  asChild
                  className="bg-red-600 hover:bg-red-700 transition-colors duration-300 w-full"
                >
                  <Link 
                    to={destination.tourPath}
                    className="flex items-center justify-center"
                  >
                    <span>Ver tour</span>
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button 
            asChild
            variant="outline" 
            className="border-red-600 text-red-600 hover:bg-red-50"
          >
            <Link to="/tours">Ver todos los tours</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
