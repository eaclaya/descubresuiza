
import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecsSection from "@/components/SpecsSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FleetSection from "@/components/FleetSection";
import FeedbackForm from "@/components/FeedbackForm";
import DestinationsSection from "@/components/DestinationsSection";
import { organizationSchema, tourSchema } from "@/utils/schemaData";

const Index_Updated = () => {
  return (
    <>
      <Helmet>
        <title>Tours Privados en Suiza | Guías Locales | Descubre Suiza</title>
        <meta name="description" content="Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas ✓ 15+ años de experiencia" />
        <meta name="keywords" content="tours suiza, excursiones suiza, guía turístico suiza, alpes suizos, tours zúrich, tours privados suiza, tours en español suiza, visitar suiza, que ver en suiza" />
        <meta property="og:title" content="Tours Privados en Suiza | Guías Locales | Descubre Suiza" />
        <meta property="og:description" content="Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas ✓ 15+ años de experiencia" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com" />
        <meta property="og:image" content="/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tours Privados en Suiza | Guías Locales | Descubre Suiza" />
        <meta name="twitter:description" content="Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas ✓ 15+ años de experiencia" />
        <meta name="twitter:image" content="/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        <link rel="canonical" href="https://descubresuiza.com" />
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(tourSchema)}
        </script>
        
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow">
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
        
        <div className="fixed bottom-6 right-6 z-50">
          <FeedbackForm />
        </div>
      </div>
    </>
  );
};

export default Index_Updated;
