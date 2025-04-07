
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";

// Esta página es un wrapper que redirige al componente TourDetail con el ID específico
const TourAlpesDetail = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour de los Alpes Suizos | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Disfruta de un recorrido por paisajes impresionantes y descubre los rincones más emblemáticos de los Alpes Suizos con nuestros guías expertos." 
        />
        <meta 
          name="keywords" 
          content="alpes suizos, tour alpes suizos, grindelwald, lauterbrunnen, lago lungern, cataratas giessbach" 
        />
      </Helmet>
      
      <TourDetail tourId="alpes" />
    </>
  );
};

export default TourAlpesDetail;
