
import { useEffect } from "react";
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
        <title>Pack Promocional 3 Tours | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Pack exclusivo de 3 tours privados en Suiza: Visita Zúrich, los Alpes Suizos y Appenzell con guías expertos en un paquete promocional."
        />
        <meta 
          name="keywords" 
          content="pack tours suiza, zurich, alpes, appenzell, tour privado, paquete promocional, vacaciones suiza" 
        />
      </Helmet>
      
      <TourDetail tourId="pack" />
    </>
  );
};

export default TourPackDetail;
