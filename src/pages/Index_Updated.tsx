import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import SwissProgressBar from "@/components/SwissProgressBar";
import { Sparkles, MapPin, Clock, Users, Star, ChevronRight } from "lucide-react";

const Index_Updated = () => {
  const tours = [
    {
      id: "zurich",
      title: "Tour de Zúrich",
      description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura y gastronomía en un tour inolvidable por la ciudad...",
      price: 170,
      regularPrice: 195,
      duration: "1 día",
      features: [
        "Visita a las Cascadas del Rin", 
        "Recorrido a pie por Zúrich", 
        "Visita a la Fábrica de Chocolate Lindt"
      ],
      image_url: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
      type: "grupal",
      max_people: 7,
      rating: 4.9,
      reviewsCount: 28,
      location: "Zúrich"
    },
    {
      id: "alpes",
      title: "Tour de los Alpes Suizos",
      description: "Descubre los majestuosos Alpes suizos con un recorrido por paisajes impresionantes y los rincones más emblemáticos de la región.",
      price: 220,
      regularPrice: 250,
      duration: "1 día",
      features: [
        "Visita al Lago Lungern", 
        "Cataratas de Giessbach", 
        "Recorrido por Grindelwald",
        "Valle de Lauterbrunnen"
      ],
      image_url: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      type: "grupal",
      max_people: 7,
      rating: 4.8,
      reviewsCount: 22,
      location: "Alpes Suizos"
    },
    {
      id: "appenzell",
      title: "Tour de Appenzell",
      description: "Disfruta de un día completo de aventura, cultura y gastronomía en la auténtica región suiza de Appenzell, uno de los destinos más pintorescos de Suiza.",
      price: 180,
      regularPrice: 205,
      duration: "1 día",
      features: [
        "Tobogán alpino Kronberg Schlitteln", 
        "Pueblo de Appenzell", 
        "Cervecería Brauerei Locher",
        "Museo del Chocolate Chocolarium"
      ],
      image_url: "https://images.unsplash.com/photo-1458668383970-8ddd3927deed?q=80&w=1170",
      type: "grupal",
      max_people: 7,
      rating: 4.7,
      reviewsCount: 16,
      location: "Appenzell"
    },
    {
      id: "pack",
      title: "Pack Promocional 3 Tours Privados",
      description: "¡Descubre lo mejor de Suiza en tan solo 3 días con nuestro exclusivo pack promocional! Combina Zúrich, Alpes y Appenzell en una experiencia completa.",
      price: 1850,
      regularPrice: 2550,
      duration: "3 días",
      features: [
        "Tour privado por Zúrich", 
        "Exploración de los Alpes Suizos", 
        "Descubrimiento de Appenzell",
        "Guía exclusivo multilingüe los 3 días"
      ],
      image_url: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
      type: "privado",
      max_people: 6,
      rating: 5.0,
      reviewsCount: 8,
      location: "Zúrich, Alpes y Appenzell"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Descubre Suiza | Tours privados y experiencias auténticas en Suiza</title>
        <meta 
          name="description" 
          content="Tours privados y experiencias auténticas en Suiza. Visita Zúrich, los Alpes Suizos y Appenzell con guías locales expertos. Reserva ya tu aventura suiza." 
        />
        <meta 
          name="keywords"
          content="tours suiza, tours privados suiza, viaje suiza, experiencias suiza, guía turístico suiza, zurich tour, alpes suizos tour, appenzell tour"
        />
        <link rel="canonical" href="https://descubresuiza.com" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Descubre Suiza | Tours privados y experiencias auténticas en Suiza" />
        <meta property="og:description" content="Tours privados y experiencias auténticas en Suiza. Visita Zúrich, los Alpes Suizos y Appenzell con guías locales expertos." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Descubre Suiza | Tours privados y experiencias auténticas" />
        <meta name="twitter:description" content="Tours privados y experiencias auténticas en Suiza con guías locales expertos. Reserva ya tu aventura suiza." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Structured Data for Google */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              "name": "Descubre Suiza",
              "url": "https://descubresuiza.com",
              "logo": "https://descubresuiza.com/logo.png",
              "description": "Tours privados y experiencias auténticas en Suiza con guías locales expertos.",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "Suiza",
                "addressLocality": "Zúrich"
              },
              "telephone": "+41 123456789",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Tours en Suiza",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "TouristTrip",
                      "name": "Tour de Zúrich",
                      "description": "Descubre la vibrante ciudad de Zúrich"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "TouristTrip",
                      "name": "Tour de los Alpes Suizos",
                      "description": "Descubre los majestuosos Alpes suizos"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "TouristTrip",
                      "name": "Tour de Appenzell",
                      "description": "Disfruta de un día en la auténtica región suiza de Appenzell"
                    }
                  }
                ]
              }
            }
          `}
        </script>
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[70vh] bg-gradient-to-r from-red-600 to-red-700 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <img 
              src="/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png" 
              alt="Suiza panorámica" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="container mx-auto px-4 h-full flex items-center relative z-10">
            <motion.div 
              className="max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Descubre la magia de Suiza
              </motion.h1>
              <motion.p 
                className="text-xl md:text-2xl opacity-90 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Tours privados y experiencias auténticas con guías locales expertos
              </motion.p>
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 shadow-lg">
                  <Link to="/tours" className="flex items-center">
                    Explorar tours <Sparkles className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700 hover:border-red-700">
                  <Link to="/tours/personalizado" className="flex items-center">
                    Diseñar mi tour
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
        
        {/* Featured Tours Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                Nuestros tours más populares
              </h2>
              <p className="text-lg text-gray-600">
                Descubre nuestras experiencias más reservadas en Suiza
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {tours.slice(0, 4).map((tour) => (
                <motion.div 
                  key={tour.id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Link to={`/tour/${tour.id}`} className="block">
                    <div className="relative">
                      <img 
                        src={tour.image_url} 
                        alt={tour.title} 
                        className="w-full h-56 object-cover"
                      />
                      <div className="absolute top-0 left-0 w-full p-3 flex justify-between items-start">
                        <div className="flex gap-2">
                          {tour.type && (
                            <div className="bg-purple-600 text-white text-xs font-semibold px-2 py-1 rounded">
                              Tour {tour.type}
                            </div>
                          )}
                          {tour.regularPrice && tour.regularPrice > tour.price && (
                            <div className="bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                              Oferta
                            </div>
                          )}
                        </div>
                        {tour.rating && tour.rating > 0 && (
                          <div className="bg-amber-500/90 text-white text-xs font-semibold px-2 py-1 rounded flex items-center gap-1">
                            <Star className="h-3 w-3 fill-white" />
                            <span>{tour.rating.toFixed(1)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{tour.title}</h3>
                      <div className="flex items-center text-gray-600 text-sm mb-4 gap-4">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {tour.duration}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {tour.location || "Suiza"}
                        </div>
                        {tour.max_people && (
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            Máx. {tour.max_people}
                          </div>
                        )}
                      </div>
                      <p className="text-gray-600 mb-4 line-clamp-2">{tour.description}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-xl text-red-600">
                            Desde {tour.price} CHF
                          </div>
                          {tour.regularPrice && tour.regularPrice > tour.price && (
                            <span className="text-gray-500 text-sm line-through">{tour.regularPrice} CHF</span>
                          )}
                        </div>
                        <Button size="sm" className="bg-red-600 hover:bg-red-700">
                          Ver detalles
                        </Button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <Link to="/tours">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 shadow-md">
                  Ver todos los tours
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Why Choose Us Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                ¿Por qué elegir Descubre Suiza?
              </h2>
              <p className="text-lg text-gray-600">
                Te ofrecemos experiencias únicas y personalizadas
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-24 h-24 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM7.07 18.93l-1.41-1.41L10.59 12 5.66 7.07l1.41-1.41L12 10.59l6.93-6.93 1.41 1.41L13.41 12l4.93 4.93-1.41 1.41L12 13.41l-4.93 4.93z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Experiencias únicas
                </h3>
                <p className="text-gray-600">
                  Creamos itinerarios personalizados para cada viajero
                </p>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="w-24 h-24 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m1-10l2 2m0 0l7-7 7 7M9 21v-7a1 1 0 011-1h0a1 1 0 011 1v7m-3 0h-3M21 12l-2-2m0 0l-7-7-7 7M19 10v10a1 1 0 001 1h-3m-1-10l-2 2m0 0l-7-7-7 7M5 21v-7a1 1 0 011-1h0a1 1 0 011 1v7m-3 0h-3m0 0h3.343M16.657 3h-3.343" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Guías locales expertos
                </h3>
                <p className="text-gray-600">
                  Conocemos cada rincón de Suiza y te llevamos a los mejores lugares
                </p>
              </motion.div>
              
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="w-24 h-24 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Atención personalizada
                </h3>
                <p className="text-gray-600">
                  Nos adaptamos a tus necesidades y preferencias para crear el viaje perfecto
                </p>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Call to Action Section */}
        <section className="py-24 bg-gradient-to-r from-red-600 to-red-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.h2 
              className="text-3xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              ¿Listo para tu aventura en Suiza?
            </motion.h2>
            <motion.p 
              className="text-lg mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Descubre la belleza de Suiza con nuestros tours privados y personalizados. ¡Reserva ahora y vive una experiencia inolvidable!
            </motion.p>
            <motion.div 
              className="flex flex-wrap justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link to="/tours">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 shadow-md">
                  Ver todos los tours
                </Button>
              </Link>
              <Link to="/contacto">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700 hover:border-red-700">
                  Contactar
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index_Updated;
