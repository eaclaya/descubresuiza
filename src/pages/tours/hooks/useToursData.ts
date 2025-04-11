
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
          
          // Asegurarse de que todos los tours tengan un campo "images"
          fetchedTours = [...fetchedTours, ...toursToAdd].map(tour => {
            // Si el tour no tiene images, pero tiene image_url, usamos esa como primera imagen
            if (!tour.images && tour.image_url) {
              return {
                ...tour,
                images: [tour.image_url]
              };
            }
            return tour;
          });
        }
        
        setTours(fetchedTours);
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
      description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza en un tour inolvidable por la ciudad...",
      price: 170,
      regularPrice: 195,
      duration: "1 día",
      features: [
        "Visita a las Cascadas del Rin", 
        "Recorrido a pie por Zúrich", 
        "Visita a la Fábrica de Chocolate Lindt"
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
      description: "Descubre los majestuosos Alpes suizos con un recorrido por paisajes impresionantes y los rincones más emblemáticos de la región.",
      price: 220,
      regularPrice: 250,
      duration: "1 día",
      features: [
        "Visita al Lago Lungern", 
        "Cataratas de Giessbach", 
        "Recorrido por Grindelwald",
        "Valle de Lauterbrunnen"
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
      description: "Disfruta de un día completo de aventura, cultura y gastronomía en la auténtica región suiza de Appenzell, uno de los destinos más pintorescos de Suiza.",
      price: 180,
      regularPrice: 205,
      duration: "1 día",
      features: [
        "Tobogán alpino Kronberg Schlitteln", 
        "Pueblo de Appenzell", 
        "Cervecería Brauerei Locher",
        "Museo del Chocolate Chocolarium"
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
      description: "¡Descubre lo mejor de Suiza en tan solo 3 días con nuestro exclusivo pack promocional! Combina Zúrich, Alpes y Appenzell en una experiencia completa.",
      price: 1850,
      regularPrice: 2550,
      duration: "3 días",
      features: [
        "Tour privado por Zúrich", 
        "Exploración de los Alpes Suizos", 
        "Descubrimiento de Appenzell",
        "Guía exclusivo multilingüe los 3 días"
      ],
      image_url: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      images: [
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
        "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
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
      description: "Crea tu propia aventura en Suiza con nuestro servicio de tours personalizados a medida. Adaptamos cada detalle según tus preferencias y tiempo disponible.",
      price: 300,
      regularPrice: 300,
      duration: "Personalizable",
      features: [
        "Itinerario a medida", 
        "Guía privado multilingüe", 
        "Transporte exclusivo",
        "Experiencias únicas según tus intereses"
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
