
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const PersonalizadoPage = () => {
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
        <link rel="canonical" href="https://descubresuiza.com/tours/personalizado" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour Personalizado en Suiza | A tu medida | Descubre Suiza" />
        <meta property="og:description" content="Crea tu tour personalizado en Suiza. Adapta el itinerario a tus preferencias con guía privado y transporte exclusivo." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/personalizado" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png" />
      </Helmet>
      
      <TourDetail tourId="personalizado" makeStickyBookingForm={true} />
    </>
  );
};

export default PersonalizadoPage;
