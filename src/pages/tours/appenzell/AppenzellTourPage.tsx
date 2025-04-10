
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourAppenzellDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Definimos la imagen principal para el tour de Appenzell
  const tourImage = "/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png";
  
  return (
    <>
      <Helmet>
        <title>Tour de Appenzell | Suiza Tradicional | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tour privado por Appenzell ✓ Visita Kronberg Schlitteln, Brauerei Locher y Chocolarium ✓ Guía local ✓ Gastronomía auténtica ✓ 15+ años experiencia" 
        />
        <meta 
          name="keywords" 
          content="appenzell suiza, kronberg schlitteln, brauerei locher, chocolarium, tour appenzell, cerveza suiza, chocolate suizo, tradiciones suizas" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/appenzell" />
      </Helmet>
      
      <TourDetail tourId="appenzell" makeStickyBookingForm={true} tourImage={tourImage} />
    </>
  );
};

export default TourAppenzellDetail;
