import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import { Clock, Calendar, Users, Star, MapPin, Info } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TourImages from "@/components/tours/TourImages";
import TourPricing from "@/components/tours/TourPricing";
import TourItinerary from "@/components/tours/TourItinerary";
import TourMap from "@/components/tours/TourMap";
import { ItineraryStop } from "@/components/tours/types";

const TourDetail = () => {
  const { tourId } = useParams<{ tourId: string }>();

  // Datos de ejemplo para el tour (reemplazar con datos reales)
  const tourTitle = "Aventura en Zurich";
  const tourImages = [
    "/lovable-uploads/e4cc72a9-c5a0-420d-8e2e-8aedca4461de.png",
    "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
    "/lovable-uploads/3a2a2b16-bd91-45ae-a330-6d25b4ccffb0.png",
    "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
    "/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png",
  ];
  const itineraryStops: ItineraryStop[] = [
    {
      id: "parada-1",
      title: "Lindenhof",
      duration: "30 minutos",
      description: "Visita al mirador Lindenhof con vistas panorámicas de la ciudad.",
      imageUrl: "/lovable-uploads/e4cc72a9-c5a0-420d-8e2e-8aedca4461de.png",
      rating: 4.5,
      reviewCount: 120,
    },
    {
      id: "parada-2",
      title: "Bahnhofstrasse",
      duration: "1 hora",
      description: "Paseo por la famosa calle Bahnhofstrasse, conocida por sus tiendas de lujo.",
      imageUrl: "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
      rating: 4.8,
      reviewCount: 240,
    },
    {
      id: "parada-3",
      title: "Casco Antiguo (Altstadt)",
      duration: "2 horas",
      description: "Exploración del casco antiguo con sus calles empedradas y edificios históricos.",
      imageUrl: "/lovable-uploads/3a2a2b16-bd91-45ae-a330-6d25b4ccffb0.png",
      rating: 4.9,
      reviewCount: 320,
      includesEntry: true,
    },
  ];
  const mapLocations = [
    {
      id: "lindenhof",
      name: "Lindenhof",
      description: "Mirador con vistas panorámicas",
      coordinates: { lat: 47.3722, lng: 8.5405 }
    },
    {
      id: "bahnhofstrasse",
      name: "Bahnhofstrasse",
      description: "Calle comercial de lujo",
      coordinates: { lat: 47.3667, lng: 8.5417 }
    },
    {
      id: "altstadt",
      name: "Casco Antiguo (Altstadt)",
      description: "Calles históricas y edificios antiguos",
      coordinates: { lat: 47.3686, lng: 8.5497 }
    }
  ];
  const tourPlans = [
    {
      id: "zurich-group",
      name: "Tour en Grupo",
      regularPrice: 50.00,
      discountPrice: 45.00,
      description: "Tour en grupo con guía local.",
      type: "grupal",
      maxPeople: 10,
      isPromoted: true
    },
    {
      id: "zurich-private",
      name: "Tour Privado",
      regularPrice: 120.00,
      discountPrice: 100.00,
      description: "Tour privado con atención personalizada.",
      type: "privado",
      maxPeople: 5
    },
    {
      id: "zurich-vip",
      name: "Tour VIP",
      regularPrice: 200.00,
      discountPrice: 180.00,
      description: "Tour VIP con extras exclusivos.",
      type: "privado-foto",
      maxPeople: 3
    }
  ];

  return (
    <>
      <Helmet>
        <title>{tourTitle} | Descubre Suiza</title>
        <meta name="description" content={`Descubre ${tourTitle} con nuestro tour especializado.`} />
      </Helmet>

      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink as={Link} to="/">Inicio</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink as={Link} to="/tours">Tours</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{tourTitle}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        
        {/* Título y calificación */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{tourTitle}</h1>
            <div className="flex items-center mt-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-sm font-medium ml-2">5.0</span>
              <span className="text-sm text-gray-600 ml-1">(58 reseñas)</span>
            </div>
          </div>
          
          <div className="flex items-center">
            <Badge variant="outline" className="flex items-center gap-1 py-1">
              <Clock className="h-3.5 w-3.5" /> Duración: 3 horas
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1 py-1 ml-2">
              <Calendar className="h-3.5 w-3.5" /> Disponible todo el año
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1 py-1 ml-2">
              <Users className="h-3.5 w-3.5" /> Máx. 10 personas
            </Badge>
          </div>
        </div>
        
        {/* Imágenes del tour */}
        <div className="mb-8">
          <TourImages images={tourImages} title={tourTitle} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contenido principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Descripción general */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Descripción General</h2>
              <div className="prose prose-slate max-w-none">
                <p className="mb-4">
                  Descubre la magia de Zúrich en nuestro exclusivo tour. Exploraremos juntos los rincones más emblemáticos de esta vibrante ciudad, desde el histórico Lindenhof hasta la elegante Bahnhofstrasse.
                </p>
                <p className="mb-4">
                  Nuestro recorrido te llevará a través del casco antiguo (Altstadt), donde podrás admirar la arquitectura medieval y sumergirte en la rica historia de Zúrich.
                </p>
                <p>
                  Este tour es perfecto para quienes desean conocer Zúrich de una manera cómoda y completa, con guías expertos que te revelarán los secretos de la ciudad.
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <p className="text-sm">
                    Nuestros tours se realizan en grupos pequeños para garantizar una experiencia personalizada. ¡Reserva ahora y vive Zúrich como nunca antes!
                  </p>
                </div>
              </div>
            </section>
            
            {/* Itinerario */}
            <section className="pt-2">
              <TourItinerary stops={itineraryStops} />
            </section>
            
            {/* Mapa */}
            <section className="pt-2 h-[500px]">
              <TourMap center={mapLocations[0].coordinates} locations={mapLocations} />
            </section>
          </div>
          
          {/* Barra lateral */}
          <div>
            {/* Precios y planes */}
            <div className="sticky top-24">
              <TourPricing plans={tourPlans} tourId={tourId || 'default-tour-id'} tourTitle={tourTitle} />
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default TourDetail;
