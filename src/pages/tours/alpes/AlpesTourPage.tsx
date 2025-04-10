
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourAlpesDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Definimos la imagen principal para el tour de los Alpes
  const tourImage = "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg";
  
  return (
    <>
      <Helmet>
        <title>Tour de los Alpes Suizos | Grindelwald, Lauterbrunnen | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tour privado por los Alpes Suizos ✓ Visita Grindelwald y Lauterbrunnen ✓ Guías locales expertos ✓ Lago Lungern y Cataratas Giessbach ✓ 15+ años experiencia" 
        />
        <meta 
          name="keywords" 
          content="alpes suizos, tour alpes suizos, grindelwald, lauterbrunnen, lago lungern, cataratas giessbach, tour privado montañas suizas" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/alpes" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour de los Alpes Suizos | Grindelwald, Lauterbrunnen | Descubre Suiza" />
        <meta property="og:description" content="Tour privado por los Alpes Suizos. Visita Grindelwald, Lauterbrunnen, el Lago Lungern y las Cataratas Giessbach. Experiencia auténtica con guías expertos." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/alpes" />
        <meta property="og:image" content={tourImage} />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour de los Alpes Suizos | Grindelwald, Lauterbrunnen | Descubre Suiza" />
        <meta name="twitter:description" content="Tour privado por los Alpes Suizos. Visita Grindelwald, Lauterbrunnen, el Lago Lungern y las Cataratas Giessbach. Experiencia auténtica con guías expertos." />
        <meta name="twitter:image" content={tourImage} />
      </Helmet>
      
      <TourDetail tourId="alpes" makeStickyBookingForm={true} tourImage={tourImage} />
    </>
  );
};

export default TourAlpesDetail;
