
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";

// Esta página es un wrapper que redirige al componente TourDetail con el ID específico
const TourZurichDetail = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour de Zúrich | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre la belleza y el encanto de Zúrich con nuestro exclusivo tour. Visita las Cascadas del Rin, explora el casco antiguo y disfruta de la fábrica de chocolate Lindt." 
        />
        <meta 
          name="keywords" 
          content="tour zúrich, zurich tour, cascadas del rin, chocolate lindt, turismo zúrich" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/zurich" />
      </Helmet>
      
      <TourDetail tourId="zurich" makeStickyBookingForm={true} moveBookingFormUp={true} />
    </>
  );
};

export default TourZurichDetail;
