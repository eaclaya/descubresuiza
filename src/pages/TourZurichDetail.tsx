
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";
import { zurichTourSchema } from "@/utils/schemaData";

// Esta página es un wrapper que redirige al componente TourDetail con el ID específico
const TourZurichDetail = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Limpiar cualquier cache potencial (esto ayuda si hay datos en localStorage)
    const clearImageCache = () => {
      const now = new Date().getTime();
      localStorage.setItem('zurich-image-cache-bust', now.toString());
    };
    
    clearImageCache();
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour de Zúrich | Descubre Suiza | Guía Privado en Español</title>
        <meta 
          name="description" 
          content="Tour por Zúrich con Descubre Suiza. Visita los principales atractivos, Cascadas del Rin y Fábrica de Chocolate Lindt con guías expertos en español. Reserva tu experiencia única." 
        />
        <meta 
          name="keywords" 
          content="descubre suiza zurich, tour zurich, cascadas del rin, fabrica de chocolate lindt, visitar zurich, atracciones zurich, guia zurich español" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/zurich" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour de Zúrich | Descubre Suiza | Guía Privado en Español" />
        <meta property="og:description" content="Tour por Zúrich con Descubre Suiza. Visita los principales atractivos, Cascadas del Rin y Fábrica de Chocolate Lindt con guías expertos en español." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/zurich" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour de Zúrich | Descubre Suiza | Guía Privado en Español" />
        <meta name="twitter:description" content="Tour por Zúrich con Descubre Suiza. Visita los principales atractivos, Cascadas del Rin y Fábrica de Chocolate Lindt con guías expertos en español." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/zurich" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/zurich" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/zurich" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/zurich" />
        
        {/* Schema.org data */}
        <script type="application/ld+json">
          {JSON.stringify(zurichTourSchema)}
        </script>
      </Helmet>
      
      <TourDetail tourId="zurich" makeStickyBookingForm={true} />
    </>
  );
};

export default TourZurichDetail;
