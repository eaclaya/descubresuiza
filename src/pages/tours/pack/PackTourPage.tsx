
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { packTourSchema } from "@/utils/schemaData";
import { useTranslation } from "react-i18next";

const TourPackDetail = () => {
  const { t } = useTranslation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>{t('seo.packTitle')}</title>
        <meta 
          name="description" 
          content={t('seo.packDescription')}
        />
        <meta 
          name="keywords" 
          content="pack tours switzerland, zurich, alps, appenzell, private tour, promotional package, switzerland vacation, premium swiss experiences" 
        />
        <meta 
          name="robots" 
          content="index, follow"
        />
        
        <link rel="canonical" href="https://descubresuiza.com/en/tours/pack" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={t('seo.packTitle')} />
        <meta property="og:description" content={t('seo.packDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/en/tours/pack" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg" />
        <meta property="og:image:alt" content="Pack of 3 tours in Switzerland with Discover Switzerland" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.packTitle')} />
        <meta name="twitter:description" content={t('seo.packDescription')} />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg" />
        
        {/* Alternative languages */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/pack" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/pack" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/pack" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/pack" />
        
        {/* Schema.org data */}
        <script type="application/ld+json">
          {JSON.stringify(packTourSchema)}
        </script>
      </Helmet>
      
      <TourDetail 
        tourId="pack" 
        makeStickyBookingForm={true}
        tourImage="/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
      />
    </>
  );
};

export default TourPackDetail;
