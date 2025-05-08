
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useTranslation } from "react-i18next";

const TourAppenzellDetail = () => {
  const { t } = useTranslation();
  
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
        <link rel="canonical" href="https://descubresuiza.com/en/tours/appenzell" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.appenzellTitle')} />
        <meta property="og:description" content={t('seo.appenzellDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/en/tours/appenzell" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/8e081e22-9636-4136-8172-703fc79b9b48.png" />
        <meta property="og:image:alt" content="Appenzell Tour - Traditional Switzerland" />
      </Helmet>
      
      <TourDetail tourId="appenzell" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAppenzellDetail;
