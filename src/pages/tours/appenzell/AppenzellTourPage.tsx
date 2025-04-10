
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourAppenzellDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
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
      </Helmet>
      
      <TourDetail tourId="appenzell" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAppenzellDetail;
