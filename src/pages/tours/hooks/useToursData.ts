
import { useState, useEffect } from "react";
import { Tour, TourPlans } from "../ToursPage";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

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
    },
    "interlaken": {
      group: { regular: 210, discount: 190 },
      private: { regular: 900, discount: 800 },
      photoSession: { regular: 1300, discount: 1150 }
    },
    "lucerna": {
      group: { regular: 180, discount: 160 },
      private: { regular: 800, discount: 700 },
      photoSession: { regular: 1200, discount: 1050 }
    },
    "berna": {
      group: { regular: 175, discount: 155 },
      private: { regular: 750, discount: 650 },
      photoSession: { regular: 1100, discount: 950 }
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
        
        let zurichExists = false;
        let alpesExists = false;
        let appenzellExists = false;
        let packExists = false;
        let personalizadoExists = false;
        let interlakenExists = false;
        let lucernaExists = false;
        let bernaExists = false;
        let fetchedTours = [];
        
        if (data && data.length > 0) {
          zurichExists = data.some(tour => tour.id === "zurich");
          alpesExists = data.some(tour => tour.id === "alpes");
          appenzellExists = data.some(tour => tour.id === "appenzell");
          packExists = data.some(tour => tour.id === "pack");
          personalizadoExists = data.some(tour => tour.id === "personalizado");
          interlakenExists = data.some(tour => tour.id === "interlaken");
          lucernaExists = data.some(tour => tour.id === "lucerna");
          bernaExists = data.some(tour => tour.id === "berna");
          fetchedTours = data;
        }
        
        if (!zurichExists || !alpesExists || !appenzellExists || !packExists || !personalizadoExists || 
            !interlakenExists || !lucernaExists || !bernaExists) {
          const defaultTours = getDefaultTours();
          
          const toursToAdd = defaultTours.filter(defaultTour => {
            if (defaultTour.id === "zurich" && zurichExists) return false;
            if (defaultTour.id === "alpes" && alpesExists) return false;
            if (defaultTour.id === "appenzell" && appenzellExists) return false;
            if (defaultTour.id === "pack" && packExists) return false;
            if (defaultTour.id === "personalizado" && personalizadoExists) return false;
            if (defaultTour.id === "interlaken" && interlakenExists) return false;
            if (defaultTour.id === "lucerna" && lucernaExists) return false;
            if (defaultTour.id === "berna" && bernaExists) return false;
            return true;
          });
          
          fetchedTours = [...fetchedTours, ...toursToAdd];
        }
        
        const processedTours = fetchedTours.map(tour => {
          if (!tour.images || !Array.isArray(tour.images) || tour.images.length === 0) {
            return {
              ...tour,
              images: tour.image_url ? [tour.image_url] : ["/placeholder.svg"]
            };
          }
          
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
        toast.error("Error al cargar los tours. Mostrando datos predeterminados.");
        setTours(getDefaultTours());
      } finally {
        setLoading(false);
      }
    };
    
    fetchTours();
  }, []);
  
  return { tours, loading, tourPrices };
};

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
      image_url: "/lovable-uploads/d16938ab-a4f7-452e-89fe-e7012f915289.png",
      images: [
        "/lovable-uploads/d16938ab-a4f7-452e-89fe-e7012f915289.png",
        "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
        "/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png"
      ],
      type: "grupal",
      max_people: 7,
      rating: 4.9,
      reviewsCount: 168,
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
      image_url: "/lovable-uploads/0144ba8f-beb1-41a5-b5aa-1467c44360b0.png",
      images: [
        "/lovable-uploads/0144ba8f-beb1-41a5-b5aa-1467c44360b0.png",
        "/lovable-uploads/d9708b91-cb21-475b-b4d9-676eb58e52aa.png",
        "/lovable-uploads/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png"
      ],
      type: "grupal",
      max_people: 7,
      rating: 4.8,
      reviewsCount: 142,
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
      image_url: "/lovable-uploads/d911273c-2cb1-4b58-a331-361d08e7f02e.png",
      images: [
        "/lovable-uploads/d911273c-2cb1-4b58-a331-361d08e7f02e.png",
        "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
        "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
      ],
      type: "grupal",
      max_people: 7,
      rating: 4.7,
      reviewsCount: 129,
      location: "Appenzell"
    },
    {
      id: "pack",
      title: "Pack Promocional 3 Tours Privados",
      description: "La experiencia definitiva de Suiza combinando nuestros tres mejores tours: Zúrich, Alpes Suizos y Appenzell. Disfruta de atención personalizada, flexibilidad en el itinerario y la comodidad de un guía privado dedicado exclusivamente a tu grupo. Explora los lugares más emblemáticos con total libertad para detenerte donde quieras y el tiempo que necesites. Una experiencia premium para descubrir lo mejor de Suiza sin preocupaciones.",
      price: 1850,
      regularPrice: 2550,
      features: [
        "Tour privado por Zúrich con todas las atracciones principales", 
        "Exploración completa de las maravillas de los Alpes Suizos", 
        "Experiencia auténtica en la tradicional región de Appenzell",
        "Guía exclusivo multilingüe para todo el recorrido",
        "Transporte premium y cómodo entre destinos",
        "Flexibilidad para modificar el itinerario según tus preferencias",
        "Recogida y regreso a tu alojamiento incluidos",
        "Recomendaciones personalizadas de restaurantes y actividades"
      ],
      image_url: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      images: [
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
        "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
      ],
      type: "privado",
      rating: 5.0,
      reviewsCount: 118,
      location: "Zúrich, Alpes y Appenzell"
    },
    {
      id: "personalizado",
      title: "Tour Personalizado en Suiza",
      description: "Tu visión, nuestro conocimiento local. Crea un tour completamente a medida según tus intereses, tiempo disponible y preferencias. Tanto si buscas aventura, gastronomía, historia o fotografía, diseñaremos juntos la experiencia perfecta adaptada exclusivamente a ti. Nuestros expertos locales te ayudarán a crear un itinerario que combine los lugares más emblemáticos con joyas ocultas que solo los lugareños conocen, ofreciéndote una perspectiva única de Suiza.",
      price: 300,
      regularPrice: 300,
      features: [
        "Itinerario totalmente a medida", 
        "Guía privado multilingüe dedicado a tu grupo", 
        "Transporte exclusivo y confortable",
        "Experiencias únicas según tus intereses específicos",
        "Recomendaciones de restaurantes locales auténticos",
        "Actividades personalizadas: senderismo, degustaciones, compras, etc.",
        "Acceso a lugares menos conocidos fuera de las rutas turísticas",
        "Asistencia en la planificación antes y durante tu estancia"
      ],
      image_url: "/lovable-uploads/50316183-8164-48da-ab9c-d5533c4e0eac.png",
      images: [
        "/lovable-uploads/50316183-8164-48da-ab9c-d5533c4e0eac.png",
        "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
      ],
      type: "privado",
      rating: 5.0,
      reviewsCount: 156,
      location: "Toda Suiza"
    },
    {
      id: "interlaken",
      title: "Tour de Interlaken y región de Jungfrau",
      description: "Explora Interlaken, la puerta de entrada a los Alpes suizos, y maravíllate con sus impresionantes paisajes y actividades al aire libre en la región de Jungfrau. Un día completo lleno de experiencias increíbles en un entorno natural incomparable.",
      price: 190,
      regularPrice: 210,
      duration: "1 día (9 horas)",
      features: [
        "Recorrido por el centro de Interlaken", 
        "Visita al mirador de Harder Kulm", 
        "Experiencia en barco por el lago Brienz",
        "Exploración del valle de Lauterbrunnen"
      ],
      image_url: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
      images: [
        "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
        "/lovable-uploads/d9708b91-cb21-475b-b4d9-676eb58e52aa.png",
        "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
      ],
      type: "grupal",
      max_people: 6,
      rating: 4.8,
      reviewsCount: 135,
      location: "Interlaken"
    },
    {
      id: "lucerna",
      title: "Tour de Lucerna y Monte Pilatus",
      description: "Visita la encantadora ciudad de Lucerna, con su famoso Puente de la Capilla, y sube al impresionante Monte Pilatus para disfrutar de vistas panorámicas 360° de los Alpes Suizos. Una combinación perfecta de cultura e historia suiza con belleza natural.",
      price: 160,
      regularPrice: 180,
      duration: "1 día (8 horas)",
      features: [
        "Visita al famoso Puente de la Capilla", 
        "Ascenso al Monte Pilatus", 
        "Recorrido por el casco antiguo de Lucerna",
        "Paseo en barco por el Lago de los Cuatro Cantones (opcional)"
      ],
      image_url: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
      images: [
        "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
        "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
        "/lovable-uploads/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png"
      ],
      type: "privado",
      max_people: 4,
      rating: 4.7,
      reviewsCount: 127,
      location: "Lucerna"
    },
    {
      id: "berna",
      title: "Tour de Berna, Capital de Suiza",
      description: "Explora la pintoresca capital de Suiza, Patrimonio de la Humanidad por la UNESCO, con sus calles medievales y encantadoras fuentes históricas. Descubre por qué Berna es considerada una de las ciudades con mejor calidad de vida del mundo.",
      price: 155,
      regularPrice: 175,
      duration: "6 horas",
      features: [
        "Visita al casco histórico medieval", 
        "Torre del Reloj (Zytglogge)", 
        "Foso de los osos (Bärengraben)",
        "Visita al Palacio Federal"
      ],
      image_url: "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
      images: [
        "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
        "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
      ],
      type: "grupal",
      max_people: 8,
      rating: 4.6,
      reviewsCount: 122,
      location: "Berna"
    }
  ];
};
