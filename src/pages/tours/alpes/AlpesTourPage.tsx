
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
          content="alpes suizos, tour alpes suizos, grindelwald, lauterbrunnen, lago lungern, cataratas giessbach, tour privado montañas suizas" 
        />
      </Helmet>
      
      <TourDetail tourId="alpes" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAlpesDetail;
