
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";

// Esta página es un wrapper que redirige al componente TourDetail con el ID específico
const TourAppenzellDetail = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour de Appenzell Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora la pintoresca región de Appenzell con nuestro tour de un día. Visita Kronberg Schlitteln, el pueblo de Appenzell, cervecería local y el museo del chocolate." 
        />
        <meta 
          name="keywords" 
          content="appenzell suiza, kronberg schlitteln, tour appenzell, cervecería locher, chocolarium, museo queso suizo" 
        />
      </Helmet>
      
      <TourDetail tourId="appenzell" />
    </>
  );
};

export default TourAppenzellDetail;
