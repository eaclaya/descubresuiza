
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useLanguage } from "@/context/LanguageContext";

const TourPackDetail = () => {
  const { t, currentLanguage } = useLanguage();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('seo.pack.title')}</title>
        <meta 
          name="description" 
          content={t('seo.pack.description')} 
        />
        <meta 
          name="keywords" 
          content="descubre suiza pack tours, pack tours suiza, zurich, alpes, appenzell, tour privado, paquete promocional, vacaciones suiza, experiencias premium suiza" 
        />
        <meta 
          name="robots" 
          content="index, follow"
        />
        
        <link rel="canonical" href={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}/tours/pack`} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.pack.title')} />
        <meta property="og:description" content={t('seo.pack.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}/tours/pack`} />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg" />
        <meta property="og:image:alt" content={t('seo.pack.imageAlt')} />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.pack.title')} />
        <meta name="twitter:description" content={t('seo.pack.description')} />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/pack" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/pack" />
        <link rel="alternate" hrefLang="it" href="https://descubresuiza.com/it/tours/pack" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/pack" />
        <link rel="alternate" hrefLang="ch" href="https://descubresuiza.com/ch/tours/pack" />
      </Helmet>
      
      <TourDetail 
        tourId="pack" 
        makeStickyBookingForm={true}
        tourImage="/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
      />
    </>
  );
};

export default TourPackDetail;
