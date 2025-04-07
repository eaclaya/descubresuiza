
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
          content="Disfruta de un día completo de aventura, cultura y gastronomía en la auténtica región suiza de Appenzell. Visita Kronberg Schlitteln, Brauerei Locher y el Chocolarium." 
        />
        <meta 
          name="keywords" 
          content="appenzell suiza, kronberg schlitteln, brauerei locher, chocolarium, tour appenzell, cerveza suiza, chocolate suizo" 
        />
      </Helmet>
      
      <TourDetail tourId="appenzell" />
    </>
  );
};

export default TourAppenzellDetail;
