
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";

// Esta página es un wrapper que redirige al componente TourDetail con el ID específico
const TourPersonalizado = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour Personalizado en Suiza | A Medida | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Crea tu tour a medida en Suiza ✓ Visita los lugares que tú elijas ✓ Guías expertos ✓ Itinerario flexible ✓ 100% personalizable ✓ 15+ años experiencia" 
        />
        <meta 
          name="keywords" 
          content="tour personalizado suiza, tour a medida, viaje personalizado suiza, itinerario personalizado, tour privado suiza" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/personalizado" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour Personalizado en Suiza | A Medida | Descubre Suiza" />
        <meta property="og:description" content="Diseña tu viaje perfecto por Suiza. Nuestro equipo de expertos locales te ayudará a crear un itinerario personalizado según tus intereses, tiempo y presupuesto." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/personalizado" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1486299267070-83823f5448dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour Personalizado en Suiza | A Medida | Descubre Suiza" />
        <meta name="twitter:description" content="Diseña tu viaje perfecto por Suiza con la ayuda de nuestros expertos locales. Tour 100% personalizado según tus intereses." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1486299267070-83823f5448dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/personalizado" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/personalizado" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/personalizado" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/personalizado" />
      </Helmet>
      
      <TourDetail tourId="personalizado" makeStickyBookingForm={true} />
    </>
  );
};

export default TourPersonalizado;
