
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourPackDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Pack Promocional 3 Tours | Zúrich, Alpes y Appenzell | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Pack exclusivo de 3 tours privados en Suiza ✓ Visita Zúrich, los Alpes Suizos y Appenzell ✓ Guías expertos ✓ Experiencia premium ✓ 15+ años experiencia" 
        />
        <meta 
          name="keywords" 
          content="pack tours suiza, zurich, alpes, appenzell, tour privado, paquete promocional, vacaciones suiza, experiencias premium suiza" 
        />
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
