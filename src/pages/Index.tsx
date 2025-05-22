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
import { useTranslation } from "react-i18next";

const Index = () => {
  const { t, i18n } = useTranslation();
  
  const currentLang = i18n.language;
  
  return (
    <>
      <Helmet>
        <title>{t('seo.title')}</title>
        <meta 
          name="description" 
          content={t('seo.description')}
        />
        <meta 
          name="keywords" 
          content="descubre suiza, tours suiza, excursiones suiza, guía turístico suiza, alpes suizos, tours zúrich, tours privados suiza, tours en español suiza, visitar suiza, qué ver en suiza" 
        />
        <meta property="og:title" content={t('seo.title')} />
        <meta property="og:description" content={t('seo.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}`} />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        <meta property="og:image:alt" content="Descubre Suiza - Private tours with expert guides" />
        <meta property="og:site_name" content="Descubre Suiza" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.title')} />
        <meta name="twitter:description" content={t('seo.description')} />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" />
        
        <link rel="canonical" href={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}`} />
        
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
        
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es" />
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
          {/* EXPERIENCIAS ÚNICAS SECCIÓN */}
          <section id="experiencias-unicas" className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                  Experiencias Únicas
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Experiencias Inolvidables en Suiza
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Descubre lo mejor de Suiza con nuestros tours diseñados para mostrarte la esencia de este país alpino, desde sus paisajes naturales hasta su rica cultura y tradiciones centenarias.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                {/* Paisajes Alpinos */}
                <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-semibold mb-2">Paisajes Alpinos</h3>
                  <p className="text-gray-700 mb-2">
                    Majestuosos Alpes suizos con picos nevados, glaciares impresionantes y vistas panorámicas que te dejarán sin aliento.
                  </p>
                  <p className="text-sm text-gray-500">
                    Excursiones guiadas a más de 3.000 metros de altitud con equipo profesional y guías expertos.
                  </p>
                </div>
                {/* Lagos Cristalinos */}
                <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-semibold mb-2">Lagos Cristalinos</h3>
                  <p className="text-gray-700 mb-2">
                    Explora los lagos más hermosos de Europa, perfectos para fotografía, navegación y momentos de relajación absoluta.
                  </p>
                  <p className="text-sm text-gray-500">
                    Paseos en barco tradicional, kayak y actividades acuáticas en entornos naturales protegidos.
                  </p>
                </div>
                {/* Trenes Panorámicos */}
                <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-semibold mb-2">Trenes Panorámicos</h3>
                  <p className="text-gray-700 mb-2">
                    Viaja en los famosos trenes suizos que recorren rutas espectaculares entre montañas, valles y cascadas.
                  </p>
                  <p className="text-sm text-gray-500">
                    Experiencias en el Glacier Express, Bernina Express y GoldenPass con ventanas panorámicas y servicio premium.
                  </p>
                </div>
                {/* Gastronomía Local */}
                <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-semibold mb-2">Gastronomía Local</h3>
                  <p className="text-gray-700 mb-2">
                    Deléitate con fondues, raclettes, chocolates artesanales y otros manjares de la exquisita cocina suiza.
                  </p>
                  <p className="text-sm text-gray-500">
                    Degustaciones guiadas, clases de cocina y visitas a productores locales de queso y chocolate.
                  </p>
                </div>
              </div>

              {/* VIDEO YOUTUBE */}
              <div className="max-w-3xl mx-auto mb-0">
                <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden shadow-lg border border-gray-200">
                  <iframe
                    src="https://www.youtube.com/embed/aZh_U6_Vf8g"
                    title="Experiencias en Suiza - Descubre Suiza"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-80 md:h-[400px] rounded-xl"
                  />
                </div>
              </div>
            </div>
          </section>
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
