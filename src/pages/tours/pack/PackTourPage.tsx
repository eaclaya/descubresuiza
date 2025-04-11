
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";
import { packTourSchema } from "@/utils/schemaData";

const TourPackDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Pack 3 Tours | Descubre Suiza | Zúrich, Alpes y Appenzell</title>
        <meta 
          name="description" 
          content="Descubre Suiza ofrece un pack exclusivo de 3 tours: Zúrich, Alpes Suizos y Appenzell. Ahorra hasta 20% con nuestros guías expertos en español. Experiencia premium con 15+ años." 
        />
        <meta 
          name="keywords" 
          content="descubre suiza pack tours, pack tours suiza, zurich, alpes, appenzell, tour privado, paquete promocional, vacaciones suiza, experiencias premium suiza" 
        />
        <meta 
          name="robots" 
          content="index, follow"
        />
        
        <link rel="canonical" href="https://descubresuiza.com/tours/pack" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Pack 3 Tours | Descubre Suiza | Zúrich, Alpes y Appenzell" />
        <meta property="og:description" content="Descubre Suiza ofrece un pack exclusivo de 3 tours: Zúrich, Alpes Suizos y Appenzell. Ahorra hasta 20% con nuestros guías expertos en español." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/pack" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg" />
        <meta property="og:image:alt" content="Pack de 3 tours por Suiza con Descubre Suiza" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pack 3 Tours | Descubre Suiza | Zúrich, Alpes y Appenzell" />
        <meta name="twitter:description" content="Descubre Suiza ofrece un pack exclusivo de 3 tours: Zúrich, Alpes Suizos y Appenzell. Ahorra hasta 20% con nuestros guías expertos." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg" />
        
        {/* Idiomas alternativos */}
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
