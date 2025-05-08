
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
          content="tour zúrich, zurich tour, cascadas del rin, chocolate lindt, turismo zúrich, guía español zúrich" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/zurich" />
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
