
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourPersonalizadoPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour Personalizado en Suiza | A tu medida | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Crea tu tour personalizado en Suiza ✓ Adapta el itinerario a tus preferencias ✓ Guía privado ✓ Transporte exclusivo ✓ Experiencias a medida" 
        />
        <meta 
          name="keywords" 
          content="tour personalizado suiza, viaje a medida suiza, itinerario personalizado, experiencia exclusiva suiza" 
        />
      </Helmet>
      
      <TourDetail tourId="personalizado" makeStickyBookingForm={true} />
    </>
  );
};

export default TourPersonalizadoPage;
