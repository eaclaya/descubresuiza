
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "./TourDetail";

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
        <title>Tour de Zúrich | La Ciudad Más Grande de Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tour por Zúrich, Vive una experiencia única recorriendo los principales atractivos de Zúrich, Cascadas del Rin y fábrica de chocolate Lindt ✓ Guías expertos" 
        />
        <meta 
          name="keywords" 
          content="tour zurich, cascadas del rin, fabrica de chocolate lindt, visitar zurich, atracciones zurich, guia zurich" 
        />
        <link rel="canonical" href="https://descubresuiza.com/tours/zurich" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Tour de Zúrich | La Ciudad Más Grande de Suiza | Descubre Suiza" />
        <meta property="og:description" content="Tour por Zúrich, Vive una experiencia única recorriendo los principales atractivos de Zúrich, Cascadas del Rin y fábrica de chocolate Lindt con guías expertos." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/zurich" />
        <meta property="og:image" content="/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tour de Zúrich | La Ciudad Más Grande de Suiza | Descubre Suiza" />
        <meta name="twitter:description" content="Tour por Zúrich, Vive una experiencia única recorriendo los principales atractivos de Zúrich, Cascadas del Rin y fábrica de chocolate Lindt con guías expertos." />
        <meta name="twitter:image" content="/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Idiomas alternativos */}
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/tours/zurich" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/zurich" />
        <link rel="alternate" hrefLang="de" href="https://descubresuiza.com/de/tours/zurich" />
        <link rel="alternate" hrefLang="fr" href="https://descubresuiza.com/fr/tours/zurich" />
      </Helmet>
      
      <TourDetail tourId="zurich" makeStickyBookingForm={true} tourImage="/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png" />
    </>
  );
};

export default TourZurichDetail;
