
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
        <title>Tour por los Alpes Suizos | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Embárcate en una aventura inolvidable a través de los impresionantes paisajes alpinos de Suiza con nuestro exclusivo tour por los Alpes." 
        />
        <meta 
          name="keywords" 
          content="tour alpes suizos, excursión montañas suiza, visitar alpes suizos, interlaken, grindelwald, lauterbrunnen" 
        />
      </Helmet>
      
      <TourDetail tourId="alpes" />
    </>
  );
};

export default TourAlpesDetail;
