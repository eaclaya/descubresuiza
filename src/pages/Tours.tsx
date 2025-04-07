import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Star } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

const Tours = () => {
  const tours = [
    {
      id: "zurich",
      title: "Tour de Zúrich",
      image: "/lovable-uploads/1a84b3b6-4ac0-4ae1-9f11-701d61106e8d.png",
      description: "Descubre la vibrante ciudad de Zúrich y las cercanas Cataratas del Rin con un guía local.",
      price: 180,
      duration: "8 horas",
      rating: 5,
      reviews: 85
    },
    {
      id: "alpes",
      title: "Tour por los Alpes",
      image: "/lovable-uploads/1582afdd-aa9d-4351-8ab9-b274a2ab7ca1.png",
      description: "Maravíllate con los espectaculares paisajes alpinos de Interlaken, Grindelwald y Lauterbrunnen.",
      price: 250,
      duration: "10 horas",
      rating: 4.9,
      reviews: 67
    },
    {
      id: "appenzell",
      title: "Tour de Appenzell",
      image: "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
      description: "Vive un día completo de aventura, cultura y gastronomía en la auténtica región suiza de Appenzell.",
      price: 180,
      duration: "9 horas",
      rating: 4.8,
      reviews: 29
    },
    {
      id: "pack-promocional",
      title: "Pack 3 Tours Privados",
      image: "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
      description: "Descubre lo mejor de Suiza en 3 días: Zúrich, Alpes y Appenzell en un pack especial con descuento.",
      price: 1850,
      duration: "3 días",
      rating: 5,
      reviews: 18,
      featured: true,
      tag: "TOP VENTAS"
    }
  ];
  
  return (
    <>
      <Helmet>
        <title>Tours en Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre los mejores tours en Suiza. Explora ciudades, montañas y paisajes impresionantes con nuestros guías locales expertos." 
        />
        <meta 
          name="keywords" 
          content="tours suiza, excursiones suiza, guía turístico suiza, alpes suizos, tours zúrich, tours privados suiza" 
        />
      </Helmet>
      
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-8">
            Nuestros Tours Más Populares
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <Card key={tour.id} className="bg-white shadow-md rounded-lg overflow-hidden">
                <Link to={`/tours/${tour.id}`}>
                  <div className="relative">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-52 object-cover"
                    />
                    {tour.featured && (
                      <Badge className="absolute top-2 left-2 bg-red-600 text-white z-10">
                        {tour.tag || "Destacado"}
                      </Badge>
                    )}
                  </div>
                  
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-lg font-semibold">{tour.title}</CardTitle>
                    <CardDescription className="text-gray-500">{tour.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="p-4 pt-2">
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm font-medium">{tour.rating.toFixed(1)}</span>
                      <span className="text-gray-500 text-sm">({tour.reviews} reseñas)</span>
                    </div>
                    
                    <Separator className="my-3" />
                    
                    <div className="flex items-center justify-between text-gray-600">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        <span>{tour.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>Suiza</span>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <Button className="w-full">
                        Desde CHF {tour.price}
                      </Button>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Tours;
