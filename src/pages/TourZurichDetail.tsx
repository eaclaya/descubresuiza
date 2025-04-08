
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
        <title>Tour de Zúrich | Visita Guiada en Español | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tour privado de Zúrich con guía local ✓ Visita las Cascadas del Rin y la fábrica de chocolate Lindt ✓ Recorridos personalizados ✓ 15+ años experiencia" 
        />
        <meta 
          name="keywords" 
          content="tour zúrich, zurich tour, cascadas del rin, chocolate lindt, turismo zúrich, guía español zúrich" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/zurich" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour de Zúrich | Visita Guiada en Español | Descubre Suiza" />
        <meta property="og:description" content="Tour privado de Zúrich con guía local. Visita las Cascadas del Rin y la fábrica de chocolate Lindt. Experiencia auténtica con guías expertos." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/zurich" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour de Zúrich | Visita Guiada en Español | Descubre Suiza" />
        <meta name="twitter:description" content="Tour privado de Zúrich con guía local. Visita las Cascadas del Rin y la fábrica de chocolate Lindt. Experiencia auténtica con guías expertos." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/zurich" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/zurich" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/zurich" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/zurich" />
      </Helmet>
      
      <TourDetail tourId="zurich" makeStickyBookingForm={true} />
    </>
  );
};

export default TourZurichDetail;
