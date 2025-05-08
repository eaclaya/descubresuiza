
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useTranslation } from "react-i18next";

const TourZurichDetail = () => {
  const { t } = useTranslation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('seo.zurichTitle')}</title>
        <meta 
          name="description" 
          content={t('seo.zurichDescription')}
        />
        <meta 
          name="keywords" 
          content="zurich tour, zurich tourism, rhine falls, lindt chocolate, zurich tourism, english guide zurich" 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/tours/zurich" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.zurichTitle')} />
        <meta property="og:description" content={t('seo.zurichDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/en/tours/zurich" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png" />
        <meta property="og:image:alt" content="Zurich City Tour - Swiss Urban Experience" />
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
