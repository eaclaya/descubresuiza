
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useTranslation } from "react-i18next";
import { appenzellTourSchema } from "@/utils/schemaData";

const TourAppenzellDetail = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('seo.appenzellTitle')}</title>
        <meta 
          name="description" 
          content={t('seo.appenzellDescription')}
        />
        <meta 
          name="keywords" 
          content="appenzell switzerland, kronberg schlitteln, brauerei locher, chocolarium, appenzell tour, swiss beer, swiss chocolate, swiss traditions" 
        />
        <link rel="canonical" href={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}/tours/appenzell`} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.appenzellTitle')} />
        <meta property="og:description" content={t('seo.appenzellDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}/tours/appenzell`} />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/8e081e22-9636-4136-8172-703fc79b9b48.png" />
        <meta property="og:image:alt" content="Appenzell Tour - Traditional Switzerland" />
        
        {/* Alternative languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/appenzell" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/appenzell" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/appenzell" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/appenzell" />
        
        {/* Schema.org data */}
        <script type="application/ld+json">
          {JSON.stringify(appenzellTourSchema)}
        </script>
      </Helmet>
      
      <TourDetail 
        tourId="appenzell" 
        makeStickyBookingForm={true}
        tourImage="/lovable-uploads/8e081e22-9636-4136-8172-703fc79b9b48.png"
      />
    </>
  );
};

export default TourAppenzellDetail;
