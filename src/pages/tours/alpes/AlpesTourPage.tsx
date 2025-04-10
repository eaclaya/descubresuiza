
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourAlpesDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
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
      </Helmet>
      
      <TourDetail tourId="alpes" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAlpesDetail;
