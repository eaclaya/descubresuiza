
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourPersonalizadoPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Definimos la imagen principal para el tour personalizado
  const tourImage = "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png";
  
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
        <link rel="canonical" href="https://descubresuiza.com/tours/personalizado" />
        <meta property="og:image" content={tourImage} />
      </Helmet>
      
      <TourDetail tourId="personalizado" makeStickyBookingForm={true} tourImage={tourImage} />
    </>
  );
};

export default TourPersonalizadoPage;
