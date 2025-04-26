
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "../../TourDetail";
import { appenzellTourSchema } from "@/utils/schemaData";

// Esta página es un wrapper que redirige al componente TourDetail con el ID específico
const TourAppenzellDetail = () => {
  // Aseguramos que cuando se cargue la página, se desplace hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Limpiar cualquier cache potencial
    const clearImageCache = () => {
      const now = new Date().getTime();
      localStorage.setItem('appenzell-image-cache-bust', now.toString());
    };
    
    clearImageCache();
  }, []);
  
  return (
    <>
      <Helmet>
        <title>Tour de Appenzell | Descubre Suiza | Suiza Tradicional</title>
        <meta 
          name="description" 
          content="Descubre Suiza te lleva a Appenzell, la Suiza más auténtica. Tour privado con visitas a Kronberg Schlitteln, Brauerei Locher y Chocolarium. Guía local experto en español." 
        />
        <meta 
          name="keywords" 
          content="descubre suiza appenzell, appenzell suiza, kronberg schlitteln, brauerei locher, chocolarium, tour appenzell, cerveza suiza, chocolate suizo, tradiciones suizas" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/appenzell" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour de Appenzell | Descubre Suiza | Suiza Tradicional" />
        <meta property="og:description" content="Descubre Suiza te lleva a Appenzell, la Suiza más auténtica. Tour privado con visitas a Kronberg Schlitteln, Brauerei Locher y Chocolarium. Guía local experto en español." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/appenzell" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour de Appenzell | Descubre Suiza | Suiza Tradicional" />
        <meta name="twitter:description" content="Descubre Suiza te lleva a Appenzell, la Suiza más auténtica. Tour privado con visitas a Kronberg Schlitteln, Brauerei Locher y Chocolarium. Guía local experto en español." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/appenzell" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/appenzell" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/appenzell" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/appenzell" />
        
        {/* Schema.org data */}
        <script type="application/ld+json">
          {JSON.stringify(appenzellTourSchema)}
        </script>
      </Helmet>
      
      <TourDetail tourId="appenzell" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAppenzellDetail;
