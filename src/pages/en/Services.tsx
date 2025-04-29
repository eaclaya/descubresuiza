
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesHeader from "@/components/en/ServicesHeader";
import ServicesFeatures from "@/components/en/ServicesFeatures";
import ServicesCTA from "@/components/en/ServicesCTA";
import ServicesCardGrid from "@/components/en/ServicesCardGrid";

const Services = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Services and Tours in Switzerland | Premium Guides and Experiences | Discover Switzerland</title>
        <meta name="description" content="Premium private tours and services in Switzerland ✓ Zurich, Alps, Appenzell ✓ Photo sessions ✓ Transfers ✓ Personalized experiences ✓ Expert local guides" />
        <meta name="keywords" content="swiss tourism services, private tours switzerland, switzerland guides, transfers switzerland, professional photography switzerland, personalized experiences switzerland" />
        <link rel="canonical" href="https://descubresuiza.com/en/services" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Services and Tours in Switzerland | Premium Guides and Experiences | Discover Switzerland" />
        <meta property="og:description" content="Discover our private tours and premium services in Switzerland: Zurich, Alps, Appenzell, photo sessions, transfers and personalized experiences." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/en/services" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Services and Tours in Switzerland | Premium Guides and Experiences | Discover Switzerland" />
        <meta name="twitter:description" content="Discover our private tours and premium services in Switzerland: Zurich, Alps, Appenzell, photo sessions, transfers and personalized experiences." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Language alternates */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/servicios" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/services" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/dienstleistungen" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/services" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/servicios" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-20">
        <section className="py-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesHeader />
            <ServicesCardGrid />
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesFeatures />
          </div>
        </section>
        
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesCTA />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Services;
