
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecsSection from "@/components/SpecsSection";
import PricingSection from "@/components/PricingSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FleetSection from "@/components/FleetSection";
import { motion, useScroll, useSpring } from "framer-motion";

// Datos estructurados para SEO
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Descubre Suiza",
  "url": "https://descubresuiza.com",
  "logo": "https://descubresuiza.com/logo.png",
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
  }
};

const tourSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "Tours Privados en Suiza",
  "description": "Disfruta de los mejores tours y experiencias por Suiza con guías en español. Visita los Alpes, lagos, ciudades históricas y pueblos pintorescos.",
  "touristType": ["Couples", "Families", "Solo Travelers", "Groups"],
  "offers": {
    "@type": "Offer",
    "price": "1299",
    "priceCurrency": "EUR",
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
          "name": "Alpes Suizos"
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "TouristAttraction",
          "name": "Zúrich"
        }
      },
      {
        "@type": "ListItem",
        "position": 3,
        "item": {
          "@type": "TouristAttraction",
          "name": "Interlaken"
        }
      },
      {
        "@type": "ListItem",
        "position": 4,
        "item": {
          "@type": "TouristAttraction",
          "name": "Grindelwald"
        }
      }
    ]
  }
};

const Index = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <Helmet>
        <title>Tours Privados en Suiza | Guías Locales | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas ✓ 15+ años de experiencia" 
        />
        <meta 
          name="keywords" 
          content="tours suiza, excursiones suiza, guía turístico suiza, alpes suizos, tours zúrich, tours privados suiza, tours en español suiza, visitar suiza, que ver en suiza" 
        />
        <meta property="og:title" content="Tours Privados en Suiza | Guías Locales | Descubre Suiza" />
        <meta property="og:description" content="Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas ✓ 15+ años de experiencia" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com" />
        <meta property="og:image" content="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tours Privados en Suiza | Guías Locales | Descubre Suiza" />
        <meta name="twitter:description" content="Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas ✓ 15+ años de experiencia" />
        <meta name="twitter:image" content="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" />
        <link rel="canonical" href="https://descubresuiza.com" />
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(tourSchema)}
        </script>
        
        {/* Hreflang tags para SEO multilingüe */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com" />
      </Helmet>
      
      {/* Barra de progreso */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-red-600 z-[9999] origin-left"
        style={{ scaleX }}
      />
      
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <FeaturesSection />
          <FleetSection />
          <SpecsSection />
          <PricingSection />
          <ReviewsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
