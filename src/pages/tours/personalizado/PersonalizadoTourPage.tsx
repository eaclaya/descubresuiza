
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const PersonalizadoTourPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour Personalizado | Descubre Suiza | Tours a tu medida</title>
        <meta 
          name="description" 
          content="Tours personalizados en Suiza. Crea tu itinerario ideal con Descubre Suiza y disfruta de una experiencia a medida con guías expertos en español." 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/personalizado" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour Personalizado | Descubre Suiza | Tours a tu medida" />
        <meta property="og:description" content="Tours personalizados en Suiza. Crea tu itinerario ideal con Descubre Suiza y disfruta de una experiencia a medida con guías expertos en español." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/personalizado" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/9c2c77e9-2192-4f6a-b4ac-69fadc0830dc.jpg" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/personalizado" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/personalizado" />
      </Helmet>
      
      <TourDetail tourId="personalizado" makeStickyBookingForm={true} />
    </>
  );
};

export default PersonalizadoTourPage;
