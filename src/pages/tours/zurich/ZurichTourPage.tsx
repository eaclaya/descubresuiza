
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { useTranslation } from "react-i18next";
import { zurichTourSchema } from "@/utils/schemaData";
import PageLayout from "@/components/PageLayout";

const TourZurichDetail = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <PageLayout>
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
        <link rel="canonical" href={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}/tours/zurich`} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.zurichTitle')} />
        <meta property="og:description" content={t('seo.zurichDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}/tours/zurich`} />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png" />
        <meta property="og:image:alt" content="Zurich City Tour - Swiss Urban Experience" />
        
        {/* Alternative languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/zurich" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/zurich" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/zurich" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/zurich" />
        
        {/* Schema.org data */}
        <script type="application/ld+json">
          {JSON.stringify(zurichTourSchema)}
        </script>
      </Helmet>
      
      <TourDetail 
        tourId="zurich" 
        makeStickyBookingForm={true} 
        tourImage="/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png"
      />
    </PageLayout>
  );
};

export default TourZurichDetail;
