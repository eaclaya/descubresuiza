
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";

const TourPackDetail = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const tourImage = "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png";
  
  return (
    <>
      <Helmet>
        <title>Pack Promocional 3 Tours | Zúrich, Alpes y Appenzell | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Pack exclusivo de 3 tours privados en Suiza ✓ Visita Zúrich, los Alpes Suizos y Appenzell ✓ Guías expertos ✓ Ahorra hasta un 20% ✓ 15+ años experiencia" 
        />
        <meta 
          name="keywords" 
          content="pack tours suiza, zurich, alpes, appenzell, tour privado, paquete promocional, vacaciones suiza, descuento tours suiza" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/pack" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Pack Promocional 3 Tours | Zúrich, Alpes y Appenzell | Descubre Suiza" />
        <meta property="og:description" content="Pack exclusivo de 3 tours privados en Suiza. Visita Zúrich, los Alpes Suizos y Appenzell con guías expertos. Ahorra hasta un 20% con nuestro paquete promocional." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/pack" />
        <meta property="og:image" content="/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pack Promocional 3 Tours | Zúrich, Alpes y Appenzell | Descubre Suiza" />
        <meta name="twitter:description" content="Pack exclusivo de 3 tours privados en Suiza. Visita Zúrich, los Alpes Suizos y Appenzell con guías expertos. Ahorra hasta un 20% con nuestro paquete." />
        <meta name="twitter:image" content="/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/pack" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/pack" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/pack" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/pack" />
      </Helmet>
      
      <TourDetail tourId="pack" makeStickyBookingForm={true} tourImage={tourImage} />
    </>
  );
};

export default TourPackDetail;
