
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesHeader from "@/components/servicios/ServicesHeader";
import ServicesCardGrid from "@/components/servicios/ServicesCardGrid";
import ServicesFeatures from "@/components/servicios/ServicesFeatures";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

const Servicios = () => {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('services.meta.title')}</title>
        <meta name="description" content={t('services.meta.description')} />
        <meta name="keywords" content={t('services.meta.keywords')} />
        <link rel="canonical" href={`https://descubresuiza.com${currentLanguage.code === 'es' ? '' : `/${currentLanguage.code}`}/servicios`} />
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('services.meta.title')} />
        <meta property="og:description" content={t('services.meta.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLanguage.code === 'es' ? '' : `/${currentLanguage.code}`}/servicios`} />
        <meta property="og:image" content="https://descubresuiza.comhttps://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('services.meta.title')} />
        <meta name="twitter:description" content={t('services.meta.description')} />
        <meta name="twitter:image" content="https://descubresuiza.comhttps://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Alternate languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/servicios" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/servicios" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/servicios" />
      </Helmet>

      <main className="flex-grow pt-20">
        <section className="py-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                {t('services.header.badge')}
              </span>
              <h1 className="text-4xl font-bold mb-4">{t('services.header.title')}</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('services.header.description')}
              </p>
              <p className="mt-4 text-md text-gray-500 max-w-2xl mx-auto">
                {t('services.header.additionalInfo')}
              </p>
            </div>
            <ServicesCardGrid />
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">{t('services.features.title')}</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('services.features.description')}
              </p>
            </div>
            <ServicesFeatures />
          </div>
        </section>
        
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">{t('services.cta.title')}</h2>
              <p className="mb-8 text-lg">
                {t('services.cta.description')}
              </p>
            </div>
            <ServicesCTA />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Servicios;
