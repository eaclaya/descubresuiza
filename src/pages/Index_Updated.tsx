
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecsSection from "@/components/SpecsSection";
import PricingSection from "@/components/PricingSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

// Datos estructurados para SEO
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Descubre Suiza",
  "url": "https://descubresuiza.com",
  "logo": "https://descubresuiza.com/logo.png",
  "description": "Tours y experiencias exclusivas para descubrir Suiza en español",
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
  "openingHours": "Mo-Fr 09:00-18:00"
};

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Descubre Suiza | Tours y Experiencias en Español</title>
        <meta name="description" content="Disfruta de los mejores tours y experiencias por Suiza con guías en español. Visita los Alpes, lagos, ciudades históricas y pueblos pintorescos." />
        <meta name="keywords" content="tours suiza, viajes suiza, guía español suiza, alpes suizos, visitar suiza, experiencias suiza" />
        <meta property="og:title" content="Descubre Suiza | Tours y Experiencias en Español" />
        <meta property="og:description" content="Disfruta de los mejores tours y experiencias por Suiza con guías en español. Visita los Alpes, lagos, ciudades históricas y pueblos pintorescos." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com" />
        <meta property="og:image" content="https://descubresuiza.com/images/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Descubre Suiza | Tours y Experiencias en Español" />
        <meta name="twitter:description" content="Disfruta de los mejores tours y experiencias por Suiza con guías en español. Visita los Alpes, lagos, ciudades históricas y pueblos pintorescos." />
        <meta name="twitter:image" content="https://descubresuiza.com/images/twitter-image.jpg" />
        <link rel="canonical" href="https://descubresuiza.com" />
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
      </Helmet>
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <FeaturesSection />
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
