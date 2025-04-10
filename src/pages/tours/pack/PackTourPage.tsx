
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourPackDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Definimos una imagen específica para este tour
  const tourImage = "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png";
  
  return (
    <>
      <Helmet>
        <title>Pack Promocional 3 Tours | Zúrich, Alpes y Appenzell | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Pack exclusivo de 3 tours privados en Suiza ✓ Visita Zúrich, los Alpes Suizos y Appenzell ✓ Guías expertos ✓ Ahorra hasta un 20% ✓ 15+ años experiencia" 
        />
        <meta 
          name="keywords" 
          content="pack tours suiza, zurich, alpes, appenzell, tour privado, paquete promocional, vacaciones suiza, descuento tours suiza" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/pack" />
        {/* Open Graph Meta Tags for Social Sharing */}
        <meta property="og:title" content="Pack Promocional 3 Tours | Zúrich, Alpes y Appenzell | Descubre Suiza" />
        <meta property="og:description" content="Pack exclusivo de 3 tours privados en Suiza. Visita Zúrich, los Alpes Suizos y Appenzell con guías expertos. Ahorra hasta un 20% en esta promoción especial." />
        <meta property="og:image" content={tourImage} />
        <meta property="og:url" content="https://descubresuiza.com/tours/pack" />
        <meta property="og:type" content="website" />
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pack Promocional 3 Tours | Descubre Suiza" />
        <meta name="twitter:description" content="Pack exclusivo de 3 tours privados en Suiza. Visita Zúrich, los Alpes Suizos y Appenzell con guías expertos." />
        <meta name="twitter:image" content={tourImage} />
      </Helmet>
      
      <TourDetail 
        tourId="pack" 
        makeStickyBookingForm={true}
        tourImage={tourImage}
      />
    </>
  );
};

export default TourPackDetail;
