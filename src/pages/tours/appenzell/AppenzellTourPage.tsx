
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useLanguage } from "@/context/LanguageContext";

const TourAppenzellDetail = () => {
  const { t, currentLanguage } = useLanguage();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('seo.appenzell.title')}</title>
        <meta 
          name="description" 
          content={t('seo.appenzell.description')} 
        />
        <meta 
          name="keywords" 
          content="appenzell suiza, kronberg schlitteln, brauerei locher, chocolarium, tour appenzell, cerveza suiza, chocolate suizo, tradiciones suizas" 
        />
        <link rel="canonical" href={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}/tours/appenzell`} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.appenzell.title')} />
        <meta property="og:description" content={t('seo.appenzell.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLanguage.urlPrefix ? '/' + currentLanguage.urlPrefix : ''}/tours/appenzell`} />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.appenzell.title')} />
        <meta name="twitter:description" content={t('seo.appenzell.description')} />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg" />
        
        {/* Alternative languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/appenzell" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/appenzell" />
        <link rel="alternate" hrefLang="it" href="https://descubresuiza.com/it/tours/appenzell" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/appenzell" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/ch/tours/appenzell" />
      </Helmet>
      
      <TourDetail 
        tourId="appenzell" 
        makeStickyBookingForm={true}
        tourImage="/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
      />
    </>
  );
};

export default TourAppenzellDetail;
