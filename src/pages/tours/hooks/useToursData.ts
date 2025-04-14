
import { useState, useEffect } from "react";
import { Tour, TourPlans } from "../ToursPage";
import { supabase } from "@/integrations/supabase/client";

export const useTourData = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  
  const tourPrices: TourPlans = {
    "zurich": {
      group: { regular: 195, discount: 170 },
      private: { regular: 850, discount: 750 },
      photoSession: { regular: 1200, discount: 1050 }
    },
    "alpes": {
      group: { regular: 250, discount: 220 },
      private: { regular: 1100, discount: 950 },
      photoSession: { regular: 1400, discount: 1250 }
    },
    "appenzell": {
      group: { regular: 205, discount: 180 },
      private: { regular: 850, discount: 750 },
      photoSession: { regular: 1200, discount: 1050 }
    },
    "pack": {
      group: { regular: 2550, discount: 1850 },
      private: { regular: 2550, discount: 1850 },
      photoSession: { regular: 3200, discount: 2450 }
    },
    "personalizado": {
      group: { regular: 300, discount: 300 },
      private: { regular: 1000, discount: 1000 },
    }
  };

  useEffect(() => {
    const fetchTours = async () => {
      setLoading(true);
      
      try {
        const { data, error } = await supabase
          .from('tours')
          .select('*');
        
        if (error) {
          throw error;
        }
        
        // Comprueba si existen los tours predeterminados
        let zurichExists = false;
        let alpesExists = false;
        let appenzellExists = false;
        let packExists = false;
        let personalizadoExists = false;
        let fetchedTours = [];
        
        if (data && data.length > 0) {
          zurichExists = data.some(tour => tour.title === "Tour de Zúrich" || tour.id === "zurich");
          alpesExists = data.some(tour => tour.title === "Tour de los Alpes Suizos" || tour.id === "alpes");
          appenzellExists = data.some(tour => tour.title === "Tour de Appenzell" || tour.id === "appenzell");
          packExists = data.some(tour => tour.title === "Pack Promocional 3 Tours Privados" || tour.id === "pack");
          personalizadoExists = data.some(tour => tour.title === "Tour Personalizado en Suiza" || tour.id === "personalizado");
          fetchedTours = data;
        }
        
        // Si falta alguno de los tours predeterminados, agregar datos por defecto
        if (!zurichExists || !alpesExists || !appenzellExists || !packExists || !personalizadoExists) {
          const defaultTours = getDefaultTours();
          
          const toursToAdd = defaultTours.filter(defaultTour => {
            if (defaultTour.id === "zurich" && zurichExists) return false;
            if (defaultTour.id === "alpes" && alpesExists) return false;
            if (defaultTour.id === "appenzell" && appenzellExists) return false;
            if (defaultTour.id === "pack" && packExists) return false;
            if (defaultTour.id === "personalizado" && personalizadoExists) return false;
            return true;
          });
          
          fetchedTours = [...fetchedTours, ...toursToAdd];
        }
        
        // Asegurarse de que todos los tours tengan imágenes consistentes y correctas
        const processedTours = fetchedTours.map(tour => {
          // Si el tour no tiene images, pero tiene image_url, usamos esa como primera imagen
          if (!tour.images || !Array.isArray(tour.images) || tour.images.length === 0) {
            return {
              ...tour,
              images: tour.image_url ? [tour.image_url] : ["/placeholder.svg"]
            };
          }
          
          // Asegurarse de que el image_url coincida con la primera imagen
          // Esto garantiza consistencia entre la tarjeta y el detalle
          if (tour.images[0] !== tour.image_url) {
            return {
              ...tour,
              image_url: tour.images[0]
            };
          }
          
          return tour;
        });
        
        setTours(processedTours);
      } catch (error) {
        console.error("Error al cargar tours:", error);
        // Datos fallback con imágenes definidas correctamente
        setTours(getDefaultTours());
      } finally {
        setLoading(false);
      }
    };
    
    fetchTours();
  }, []);
  
  return { tours, loading, tourPrices };
};

// Función para obtener tours por defecto
const getDefaultTours = (): Tour[] => {
  return [
    {
      id: "zurich",
      title: "Tour de Zúrich",
      description: "Descubre la vibrante ciudad de Zúrich, una combinación perfecta de historia, cultura y modernidad. Recorre sus calles medievales, visita las impresionantes Cascadas del Rin y disfruta de una deliciosa experiencia chocolatera en la Fábrica Lindt.",
      price: 170,
      regularPrice: 195,
      duration: "1 día (8 horas)",
      features: [
        "Visita a las Cascadas del Rin", 
        "Recorrido a pie por el centro histórico", 
        "Visita a la Fábrica de Chocolate Lindt",
        "Tiempo libre para compras"
      ],
      image_url: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
      images: [
        "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
        "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
        "/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png"
      ],
      type: "grupal",
      max_people: 7,
      rating: 4.9,
      reviewsCount: 28,
      location: "Zúrich"
    },
    {
      id: "alpes",
      title: "Tour de los Alpes Suizos",
      description: "Una experiencia inolvidable en el corazón de los Alpes suizos. Admira paisajes que quitan el aliento, lagos cristalinos, cascadas espectaculares y pintorescos pueblos de montaña. Disfruta del aire puro y la majestuosidad de la naturaleza suiza.",
      price: 220,
      regularPrice: 250,
      duration: "1 día (10 horas)",
      features: [
        "Visita al Lago Lungern de aguas turquesas", 
        "Impresionantes Cataratas de Giessbach", 
        "Recorrido por el pueblo de Grindelwald",
        "Valle de Lauterbrunnen y sus 72 cascadas"
      ],
      image_url: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      images: [
        "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
        "/lovable-uploads/d9708b91-cb21-475b-b4d9-676eb58e52aa.png",
        "/lovable-uploads/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png"
      ],
      type: "grupal",
      max_people: 7,
      rating: 4.8,
      reviewsCount: 22,
      location: "Alpes Suizos"
    },
    {
      id: "appenzell",
      title: "Tour de Appenzell",
      description: "Descubre la región más tradicional de Suiza en un recorrido por Appenzell. Admira sus casas coloridas con fachadas pintadas a mano, prueba su famoso queso local, visita una cervecería tradicional y diviértete en el tobogán alpino con vistas panorámicas impresionantes.",
      price: 180,
      regularPrice: 205,
      duration: "1 día (9 horas)",
      features: [
        "Diversión en el tobogán alpino Kronberg", 
        "Visita al pintoresco pueblo de Appenzell", 
        "Degustación en la Cervecería Brauerei Locher",
        "Experiencia en el Museo del Chocolate Chocolarium"
      ],
      image_url: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
      images: [
        "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
        "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
        "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
      ],
      type: "grupal",
      max_people: 7,
      rating: 4.7,
      reviewsCount: 16,
      location: "Appenzell"
    },
    {
      id: "pack",
      title: "Pack Promocional 3 Tours Privados",
      description: "La experiencia definitiva de Suiza en tres días inolvidables. Este pack exclusivo combina nuestros tres mejores tours: Zúrich, Alpes Suizos y Appenzell. Disfruta de atención personalizada, flexibilidad en el itinerario y la comodidad de un guía privado dedicado exclusivamente a tu grupo.",
      price: 1850,
      regularPrice: 2550,
      duration: "3 días (24 horas totales)",
      features: [
        "Tour privado por Zúrich con todas las atracciones principales", 
        "Día completo explorando las maravillas de los Alpes Suizos", 
        "Experiencia auténtica en la tradicional región de Appenzell",
        "Guía exclusivo multilingüe los 3 días"
      ],
      image_url: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      images: [
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
        "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
      ],
      type: "privado",
      max_people: 6,
      rating: 5.0,
      reviewsCount: 8,
      location: "Zúrich, Alpes y Appenzell"
    },
    {
      id: "personalizado",
      title: "Tour Personalizado en Suiza",
      description: "Tu visión, nuestro conocimiento local. Crea un tour completamente a medida según tus intereses, tiempo disponible y preferencias. Tanto si buscas aventura, gastronomía, historia o fotografía, diseñaremos juntos la experiencia perfecta adaptada exclusivamente a ti.",
      price: 300,
      regularPrice: 300,
      duration: "Personalizable (4-12 horas)",
      features: [
        "Itinerario totalmente a medida", 
        "Guía privado multilingüe dedicado a tu grupo", 
        "Transporte exclusivo y confortable",
        "Experiencias únicas según tus intereses específicos"
      ],
      image_url: "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
      images: [
        "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
        "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
      ],
      type: "privado",
      max_people: 8,
      rating: 5.0,
      reviewsCount: 14,
      location: "Toda Suiza"
    }
  ];
};
