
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
          content="appenzell suiza, kronberg schlitteln, brauerei locher, chocolarium, tour appenzell, cerveza suiza, chocolate suizo, tradiciones suizas" 
        />
      </Helmet>
      
      <TourDetail tourId="appenzell" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAppenzellDetail;
