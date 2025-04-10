
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourZurichDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour de Zúrich | Visita Guiada en Español | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tour privado de Zúrich con guía local ✓ Visita las Cascadas del Rin y la fábrica de chocolate Lindt ✓ Recorridos personalizados ✓ 15+ años experiencia" 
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
        tourImage="/lovable-uploads/5b57e7b1-7af7-4d29-8c20-9a5a4f5d1831.png"
      />
    </>
  );
};

export default TourZurichDetail;
