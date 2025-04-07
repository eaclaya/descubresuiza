
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";

// Esta página es un wrapper que redirige al componente TourDetail con el ID específico
const TourPackDetail = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Pack Promocional 3 Tours Privados Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre lo mejor de Suiza en 3 días con nuestro exclusivo pack promocional que combina Zúrich, los Alpes y Appenzell. Tours privados con guía local." 
        />
        <meta 
          name="keywords" 
          content="pack tours suiza, tour zúrich, tour alpes suizos, tour appenzell, pack promocional suiza, tours privados suiza" 
        />
      </Helmet>
      
      <TourDetail tourId="pack-promocional" />
    </>
  );
};

export default TourPackDetail;
