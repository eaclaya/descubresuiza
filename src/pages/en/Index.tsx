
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

const Index = () => {
  // Updated schema for English page
  const englishHomePageSchema = {
    ...homePageSchema,
    name: "Discover Switzerland - Private Tours with Expert Guides",
    description: "Experience authentic Switzerland with our private tours. Expert local guides, personalized excursions, and the best experiences in Zurich, Alps, and more destinations.",
    url: "https://descubresuiza.com/en",
    inLanguage: "en"
  };

  const englishOrganizationSchema = {
    ...organizationSchema,
    description: "Private and personalized tours through Switzerland with expert local guides in English"
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Private Tours in Switzerland | Discover Switzerland | English-speaking Guides</title>
        <meta 
          name="description" 
          content="Discover Switzerland with private tours, expert local guides in English. Swiss Alps, Zurich, Interlaken, Grindelwald. Personalized tours and unique experiences. 15+ years of experience." 
        />
        <meta 
          name="keywords" 
          content="discover switzerland, switzerland tours, switzerland excursions, switzerland tour guide, swiss alps, zurich tours, private tours switzerland, english tours switzerland, visit switzerland, what to see in switzerland" 
        />
        <meta property="og:title" content="Private Tours in Switzerland | Discover Switzerland | English-speaking Guides" />
        <meta property="og:description" content="Discover Switzerland with private tours and expert local guides. Visit the Swiss Alps, Zurich, Interlaken and Appenzell. Quality personalized experiences." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/en" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        <meta property="og:image:alt" content="Discover Switzerland - Private tours with expert guides" />
        <meta property="og:site_name" content="Discover Switzerland" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Private Tours in Switzerland | Discover Switzerland | English-speaking Guides" />
        <meta name="twitter:description" content="Discover Switzerland with private tours and expert local guides. Visit the Swiss Alps, Zurich, Interlaken and Appenzell. Quality personalized experiences." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        
        <link rel="canonical" href="https://descubresuiza.com/en" />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        <meta name="geo.region" content="CH" />
        <meta name="geo.placename" content="Zurich" />
        <meta name="geo.position" content="47.3769;8.5417" />
        <meta name="ICBM" content="47.3769, 8.5417" />
        
        <script type="application/ld+json">
          {JSON.stringify(englishOrganizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(tourSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(englishHomePageSchema)}
        </script>
        
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr" />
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
