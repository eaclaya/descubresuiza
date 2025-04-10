
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";

// Esta página es un wrapper que redirige al componente TourDetail con el ID específico
const TourAlpesDetail = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Limpiar cualquier cache potencial
    const clearImageCache = () => {
      const now = new Date().getTime();
      localStorage.setItem('alpes-image-cache-bust', now.toString());
    };
    
    clearImageCache();
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour de los Alpes Suizos | Grindelwald, Lauterbrunnen | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tour privado por los Alpes Suizos ✓ Visita Grindelwald y Lauterbrunnen ✓ Guías locales expertos ✓ Lago Lungern y Cataratas Giessbach ✓ 15+ años experiencia" 
        />
        <meta 
          name="keywords" 
          content="alpes suizos, tour alpes suizos, grindelwald, lauterbrunnen, lago lungern, cataratas giessbach, tour privado montañas suizas" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/alpes" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour de los Alpes Suizos | Grindelwald, Lauterbrunnen | Descubre Suiza" />
        <meta property="og:description" content="Tour privado por los Alpes Suizos. Visita Grindelwald, Lauterbrunnen, el Lago Lungern y las Cataratas Giessbach. Experiencia auténtica con guías expertos." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/alpes" />
        <meta property="og:image" content="/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour de los Alpes Suizos | Grindelwald, Lauterbrunnen | Descubre Suiza" />
        <meta name="twitter:description" content="Tour privado por los Alpes Suizos. Visita Grindelwald, Lauterbrunnen, el Lago Lungern y las Cataratas Giessbach. Experiencia auténtica con guías expertos." />
        <meta name="twitter:image" content="/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/alpes" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/alpes" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/alpes" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/alpes" />
      </Helmet>
      
      <TourDetail tourId="alpes" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAlpesDetail;
