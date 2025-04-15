
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecsSection from "@/components/SpecsSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FleetSection from "@/components/FleetSection";
import DestinationsSection from "@/components/DestinationsSection";
import { 
  organizationSchema, 
  tourSchema, 
  faqSchema, 
  homePageSchema 
} from "@/utils/schemaData";
import { useLanguage } from "@/context/LanguageContext";

const Index = () => {
  const { t, currentLanguage } = useLanguage();
  
  return (
    <>
      <Helmet>
        <title>{t('seo.home.title')}</title>
        <meta 
          name="description" 
          content={t('seo.home.description')} 
        />
        <meta 
          name="keywords" 
          content="descubre suiza, tours suiza, excursiones suiza, guía turístico suiza, alpes suizos, tours zúrich, tours privados suiza, tours en español suiza, visitar suiza, qué ver en suiza" 
        />
        <meta property="og:title" content={t('seo.home.title')} />
        <meta property="og:description" content={t('seo.home.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        <meta property="og:image:alt" content="Descubre Suiza - Tours privados con guías expertos" />
        <meta property="og:site_name" content="Descubre Suiza" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.home.title')} />
        <meta name="twitter:description" content={t('seo.home.description')} />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        
        <link rel="canonical" href={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}`} />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        <meta name="geo.region" content="CH" />
        <meta name="geo.placename" content="Zurich" />
        <meta name="geo.position" content="47.3769;8.5417" />
        <meta name="ICBM" content="47.3769, 8.5417" />
        
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(tourSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(homePageSchema)}
        </script>
        
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/ch" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr" />
        <link rel="alternate" hrefLang="it" href="https://descubresuiza.com/it" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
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
      </div>
    </>
  );
};

export default Index;
