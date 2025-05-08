
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesHeader from "@/components/servicios/ServicesHeader";
import ServicesCardGrid from "@/components/servicios/ServicesCardGrid";
import ServicesFeatures from "@/components/servicios/ServicesFeatures";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import { useTranslation } from "react-i18next";

const Servicios = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('seo.servicesTitle')}</title>
        <meta name="description" content={t('seo.servicesDescription')} />
        <meta name="keywords" content="servicios turísticos suiza, tours privados suiza, guías suiza, traslados suiza, fotografía profesional suiza, experiencias personalizadas suiza" />
        <link rel="canonical" href={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}/servicios`} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.servicesTitle')} />
        <meta property="og:description" content={t('seo.servicesDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}/servicios`} />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.servicesTitle')} />
        <meta name="twitter:description" content={t('seo.servicesDescription')} />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/servicios" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/servicios" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/servicios" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/servicios" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/servicios" />
      </Helmet>
      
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

export default Servicios;
