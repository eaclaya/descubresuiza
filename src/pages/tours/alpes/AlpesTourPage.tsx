
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useLanguage } from "@/context/LanguageContext";

const TourAlpesDetail = () => {
  const { t, currentLanguage } = useLanguage();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('seo.alps.title')}</title>
        <meta 
          name="description" 
          content={t('seo.alps.description')} 
        />
        <meta 
          name="keywords" 
          content="alpes suizos, tour alpes suizos, grindelwald, lauterbrunnen, lago lungern, cataratas giessbach, tour privado montañas suizas" 
        />
        <link rel="canonical" href={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}/tours/alpes`} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.alps.title')} />
        <meta property="og:description" content={t('seo.alps.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}/tours/alpes`} />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.alps.title')} />
        <meta name="twitter:description" content={t('seo.alps.description')} />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg" />
        
        {/* Alternative languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/alpes" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/alpes" />
        <link rel="alternate" hrefLang="it" href="https://descubresuiza.com/it/tours/alpes" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/alpes" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/ch/tours/alpes" />
      </Helmet>
      
      <TourDetail 
        tourId="alpes" 
        makeStickyBookingForm={true}
        tourImage="/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
      />
    </>
  );
};

export default TourAlpesDetail;
