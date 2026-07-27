import { useState, useEffect } from "react";
import { Tour, TourPlans } from "../ToursPage";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import type { Tour as ApiTour } from "@/types/tour";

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
      group: { regular: 250, discount: 200 },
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
        const response = await apiClient.getTours();
        const apiTours: ApiTour[] = 'data' in response ? response.data : [];

        if (apiTours.length === 0) {
          // Use default tours if API returns no data
          setTours(getDefaultTours());
          return;
        }

        // Transform API tours to legacy format
        const transformedTours = apiTours.map((apiTour): Tour => {
          // Extract images URLs
          const imageUrls = apiTour.images
            ?.sort((a, b) => a.sort_order - b.sort_order)
            .map(img => img.image_url) || [];

          // Use featured image or first image or placeholder
          const mainImage = apiTour.featured_image_url || imageUrls[0] || "/placeholder.svg";

          // Format duration string
          const dayText = apiTour.duration_days > 1 ? 'días' : 'día';
          let duration = `${apiTour.duration_days} ${dayText}`;
          if (apiTour.duration_hours) {
            duration += ` (${apiTour.duration_hours} horas)`;
          }

          return {
            id: apiTour.slug,
            title: apiTour.title,
            description: apiTour.description,
            price: apiTour.base_price,
            regularPrice: apiTour.base_price,
            duration,
            features: (apiTour.stops && apiTour.stops.length > 0)
              ? apiTour.stops.map(st => st.title)
              : (apiTour.itineraries && apiTour.itineraries.length > 0)
                ? apiTour.itineraries.map(it => it.title)
                : [],
            image_url: mainImage,
            images: imageUrls.length > 0 ? imageUrls : [mainImage],
            type: apiTour.category,
            max_people: apiTour.max_participants,
            rating: 4.8, // Default rating
            reviewsCount: 100, // Default review count
            location: apiTour.category,
            sort_order: apiTour.sort_order,
          };
        });

        setTours(transformedTours);
      } catch (error) {
        console.error("Error al cargar tours desde API:", error);
        toast.error("Error al cargar los tours desde el servidor. Mostrando datos predeterminados.");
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
      image_url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/d16938ab-a4f7-452e-89fe-e7012f915289.png",
      images: [
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/d16938ab-a4f7-452e-89fe-e7012f915289.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/ed41a584-8320-48ad-a714-1af1ce53d80a.png"
      ],
      type: "grupal",
      max_people: 7,
      rating: 4.9,
      reviewsCount: 168,
      location: "Zúrich",
      sort_order: 1
    },
    {
      id: "alpes",
      title: "Tour de los Alpes Suizos",
      description: "Una experiencia inolvidable en el corazón de los Alpes suizos. Admira paisajes que quitan el aliento, lagos cristalinos, cascadas espectaculares y pintorescos pueblos de montaña. Disfruta del aire puro y la majestuosidad de la naturaleza suiza.",
      price: 200,
      regularPrice: 250,
      duration: "1 día (10 horas)",
      features: [
        "Visita al Lago Lungern de aguas turquesas", 
        "Impresionantes Cataratas de Giessbach", 
        "Recorrido por el pueblo de Grindelwald",
        "Valle de Lauterbrunnen y sus 72 cascadas"
      ],
      image_url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/0144ba8f-beb1-41a5-b5aa-1467c44360b0.png",
      images: [
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/0144ba8f-beb1-41a5-b5aa-1467c44360b0.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/d9708b91-cb21-475b-b4d9-676eb58e52aa.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png"
      ],
      type: "grupal",
      max_people: 8,
      rating: 4.8,
      reviewsCount: 142,
      location: "Alpes Suizos",
      sort_order: 2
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
      image_url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/d911273c-2cb1-4b58-a331-361d08e7f02e.png",
      images: [
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/d911273c-2cb1-4b58-a331-361d08e7f02e.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
      ],
      type: "grupal",
      max_people: 7,
      rating: 4.7,
      reviewsCount: 129,
      location: "Appenzell",
      sort_order: 3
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
      image_url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      images: [
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/24704502-60c3-45e2-9c42-788ce8d52347.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
      ],
      type: "privado",
      max_people: 6,
      rating: 5.0,
      reviewsCount: 118,
      location: "Zúrich, Alpes y Appenzell",
      sort_order: 4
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
      image_url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/50316183-8164-48da-ab9c-d5533c4e0eac.png",
      images: [
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/50316183-8164-48da-ab9c-d5533c4e0eac.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
      ],
      type: "privado",
      max_people: 8,
      rating: 5.0,
      reviewsCount: 156,
      location: "Toda Suiza",
      sort_order: 5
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
      image_url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
      images: [
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/d9708b91-cb21-475b-b4d9-676eb58e52aa.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
      ],
      type: "grupal",
      max_people: 6,
      rating: 4.8,
      reviewsCount: 135,
      location: "Interlaken",
      sort_order: 6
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
      image_url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
      images: [
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png"
      ],
      type: "privado",
      max_people: 4,
      rating: 4.7,
      reviewsCount: 127,
      location: "Lucerna",
      sort_order: 7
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
      image_url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
      images: [
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
        "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
      ],
      type: "grupal",
      max_people: 8,
      rating: 4.6,
      reviewsCount: 122,
      location: "Berna",
      sort_order: 8
    }
  ];
};
