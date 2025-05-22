
import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecsSection from "@/components/SpecsSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FleetSection from "@/components/FleetSection";
import DestinationsSection from "@/components/DestinationsSection";
import { organizationSchema, tourSchema } from "@/utils/schemaData";
import { useTranslation } from "react-i18next";

const Index_Updated = () => {
  const { t, i18n } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t('seo.title')}</title>
        <meta name="description" content={t('seo.description')} />
        <meta name="keywords" content="tours switzerland, excursions switzerland, swiss tour guide, swiss alps, zurich tours, private tours switzerland, english guide switzerland, visit switzerland" />
        <meta property="og:title" content={t('seo.title')} />
        <meta property="og:description" content={t('seo.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com" />
        <meta property="og:image" content="/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.title')} />
        <meta name="twitter:description" content={t('seo.description')} />
        <meta name="twitter:image" content="/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        <link rel="canonical" href="https://descubresuiza.com" />
        
        {/* Alternative languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr" />
        
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(tourSchema)}
        </script>
      </Helmet>
      
      <HeroSection />
      <FeaturesSection />
      <DestinationsSection />
      <SpecsSection />
      <FleetSection />
      <ReviewsSection />
      <CTASection />
      <Footer />
    </>
  );
};

export default Index_Updated;
