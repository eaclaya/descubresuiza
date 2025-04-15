
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useLanguage } from "@/context/LanguageContext";

const TourZurichDetail = () => {
  const { t, currentLanguage } = useLanguage();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('seo.zurich.title')}</title>
        <meta 
          name="description" 
          content={t('seo.zurich.description')} 
        />
        <meta 
          name="keywords" 
          content="tour zúrich, zurich tour, cascadas del rin, chocolate lindt, turismo zúrich, guía español zúrich" 
        />
        <link rel="canonical" href={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}/tours/zurich`} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.zurich.title')} />
        <meta property="og:description" content={t('seo.zurich.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}/tours/zurich`} />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.zurich.title')} />
        <meta name="twitter:description" content={t('seo.zurich.description')} />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png" />
        
        {/* Alternative languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/zurich" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/zurich" />
        <link rel="alternate" hrefLang="it" href="https://descubresuiza.com/it/tours/zurich" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/zurich" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/ch/tours/zurich" />
      </Helmet>
      
      <TourDetail 
        tourId="zurich" 
        makeStickyBookingForm={true} 
        tourImage="/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png"
      />
    </>
  );
};

export default TourZurichDetail;
