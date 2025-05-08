
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useTranslation } from "react-i18next";

const TourAlpesDetail = () => {
  const { t } = useTranslation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('seo.alpsTitle')}</title>
        <meta 
          name="description" 
          content={t('seo.alpsDescription')} 
        />
        <meta 
          name="keywords" 
          content="swiss alps, swiss alps tour, grindelwald, lauterbrunnen, lake lungern, giessbach falls, private tour swiss mountains" 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/tours/alpes" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.alpsTitle')} />
        <meta property="og:description" content={t('seo.alpsDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/en/tours/alpes" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/2eca5d62-53c7-47ea-a14a-04cca3059383.png" />
        <meta property="og:image:alt" content="Swiss Alps Tour - Grindelwald and Lauterbrunnen" />
      </Helmet>
      
      <TourDetail tourId="alpes" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAlpesDetail;
