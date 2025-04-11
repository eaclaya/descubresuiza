
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecsSection from "@/components/SpecsSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FleetSection from "@/components/FleetSection";
import FeedbackForm from "@/components/FeedbackForm";
import DestinationsSection from "@/components/DestinationsSection";
import SwissProgressBar from "@/components/SwissProgressBar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { useState } from "react";

// Datos estructurados para SEO
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Descubre Suiza",
  "url": "https://descubresuiza.com",
  "logo": "https://descubresuiza.com/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png",
  "description": "Tours privados en Suiza con guías locales expertos. Alpes Suizos, Zúrich, Interlaken, Grindelwald, tours personalizados y experiencias únicas con más de 15 años de experiencia.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bahnhofstrasse, 15",
    "addressLocality": "Zürich",
    "addressRegion": "ZH",
    "postalCode": "8001",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.3769,
    "longitude": 8.5417
  },
  "telephone": "+41123456789",
  "email": "info@descubresuiza.com",
  "openingHours": "Mo-Fr 09:00-18:00",
  "sameAs": [
    "https://www.instagram.com/descubre_suiza/",
    "https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "124"
  },
  "priceRange": "€€€"
};

const tourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "Tours Privados en Suiza",
  "description": "Disfruta de los mejores tours y experiencias por Suiza con guías en español. Visita los Alpes, lagos, ciudades históricas y pueblos pintorescos.",
  "touristType": ["Couples", "Families", "Solo Travelers", "Groups"],
  "offers": {
    "@type": "AggregateOffer",
    "lowPrice": "499",
    "highPrice": "1299",
    "priceCurrency": "EUR",
    "offerCount": "4",
    "availability": "https://schema.org/InStock"
  },
  "itinerary": {
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "TouristAttraction",
          "name": "Alpes Suizos",
          "description": "Descubre los impresionantes paisajes alpinos suizos, incluyendo Grindelwald y Lauterbrunnen."
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "TouristAttraction",
          "name": "Zúrich",
          "description": "Visita Zúrich, la ciudad más grande de Suiza, incluyendo el casco antiguo y las Cascadas del Rin."
        }
      },
      {
        "@type": "ListItem",
        "position": 3,
        "item": {
          "@type": "TouristAttraction",
          "name": "Appenzell",
          "description": "Explora la auténtica Suiza rural de Appenzell, con sus tradiciones únicas y paisajes idílicos."
        }
      },
      {
        "@type": "ListItem",
        "position": 4,
        "item": {
          "@type": "TouristAttraction",
          "name": "Interlaken",
          "description": "Descubre Interlaken, ubicada entre dos lagos y puerta de entrada a los Alpes."
        }
      }
    ]
  }
};

// FAQs estructuradas para SEO
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Qué idiomas hablan sus guías?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nuestros guías hablan español, inglés y alemán. Algunos guías también hablan italiano, francés y portugués."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto duran los tours?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "La mayoría de nuestros tours duran entre 7 y 8 horas, pero tenemos opciones de medio día (4-5 horas) y tours de varios días."
      }
    },
    {
      "@type": "Question",
      "name": "¿Incluyen los tours el transporte?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí, todos nuestros tours incluyen transporte privado en vehículos confortables con conductor-guía personal."
      }
    }
  ]
};

const Index = () => {
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>Tours Privados en Suiza | Guías en Español | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas ✓ 15+ años de experiencia" 
        />
        <meta 
          name="keywords" 
          content="tours suiza, excursiones suiza, guía turístico suiza, alpes suizos, tours zúrich, tours privados suiza, tours en español suiza, visitar suiza, qué ver en suiza" 
        />
        <meta property="og:title" content="Tours Privados en Suiza | Guías en Español | Descubre Suiza" />
        <meta property="og:description" content="Tours privados en Suiza con guías locales expertos. Visita los Alpes Suizos, Zúrich, Interlaken y Appenzell. Experiencias personalizadas de calidad." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        <meta property="og:image:alt" content="Tours privados en Suiza con guías expertos" />
        <meta property="og:site_name" content="Descubre Suiza" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tours Privados en Suiza | Guías en Español | Descubre Suiza" />
        <meta name="twitter:description" content="Tours privados en Suiza con guías locales expertos. Visita los Alpes Suizos, Zúrich, Interlaken y Appenzell. Experiencias personalizadas de calidad." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        
        <link rel="canonical" href="https://descubresuiza.com" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        
        {/* Datos estructurados */}
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(tourSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com" />
      </Helmet>
      
      <div className="min-h-screen">
        <Header />
        <SwissProgressBar />
        
        <main>
          <HeroSection />
          <div id="features">
            <FeaturesSection />
          </div>
          <DestinationsSection />
          <CTASection />
          <FleetSection />
          <SpecsSection />
          <ReviewsSection />
        </main>
        
        <Footer />
        <ScrollToTopButton />
        
        {/* Formulario de Feedback */}
        <FeedbackForm 
          open={feedbackOpen}
          onOpenChange={setFeedbackOpen}
        />
      </div>
    </>
  );
};

export default Index;
