
import { useState, useEffect } from 'react';

// Define la estructura de un tour
interface Tour {
  id: string;
  title: string;
  description: string;
  location?: string;
  duration: string;
  max_people?: number;
  price?: number;
  image_url?: string;
  images?: string[];
  features?: string[];
}

// Datos de ejemplo para los tours
const toursData: Record<string, Tour> = {
  "zurich": {
    id: "zurich",
    title: "Tour de Zúrich",
    description: "Descubre la ciudad más grande de Suiza con un tour que incluye la visita a las Cascadas del Rin y la fábrica de chocolate Lindt. Nuestro recorrido te llevará por los puntos más emblemáticos de esta hermosa ciudad.",
    location: "Zúrich",
    duration: "8 horas",
    max_people: 8,
    price: 650,
    image_url: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
    images: [
      "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
      "/lovable-uploads/64588727-f15f-4ad0-815d-ab6371eb72b0.png",
      "/lovable-uploads/0f0edc74-0995-4a49-8cd0-245b2f5945fd.png"
    ],
    features: [
      "Visita guiada por la ciudad de Zúrich",
      "Excursión a las Cascadas del Rin",
      "Visita a la fábrica de chocolate Lindt",
      "Guía privado en español",
      "Transporte privado",
      "Flexibilidad en el itinerario"
    ]
  },
  "alpes": {
    id: "alpes",
    title: "Tour de los Alpes Suizos",
    description: "Explora la impresionante belleza de los Alpes Suizos en un tour que incluye visitas a Grindelwald, Lauterbrunnen, el Lago Lungern y las Cataratas Giessbach. Una experiencia inolvidable en la naturaleza suiza.",
    location: "Alpes Suizos",
    duration: "10 horas",
    max_people: 6,
    price: 750,
    image_url: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
    images: [
      "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
      "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
    ],
    features: [
      "Visita a Grindelwald y Lauterbrunnen",
      "Parada en el Lago Lungern",
      "Visita a las Cataratas Giessbach",
      "Guía privado en español",
      "Transporte privado",
      "Tiempo libre para actividades opcionales"
    ]
  },
  "appenzell": {
    id: "appenzell",
    title: "Tour de Appenzell",
    description: "Descubre la Suiza más tradicional y rural en Appenzell. Visita Kronberg Schlitteln, Brauerei Locher y Chocolarium. Una experiencia auténtica con lo mejor de la gastronomía y tradiciones suizas.",
    location: "Appenzell",
    duration: "9 horas",
    max_people: 6,
    price: 700,
    image_url: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
    images: [
      "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
      "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
      "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg"
    ],
    features: [
      "Visita a Kronberg Schlitteln",
      "Tour por la cervecería Brauerei Locher",
      "Experiencia en Chocolarium",
      "Degustación de productos locales",
      "Guía privado en español",
      "Transporte privado"
    ]
  },
  "pack": {
    id: "pack",
    title: "Pack Promocional 3 Tours",
    description: "Aprovecha nuestro pack promocional que incluye tres tours privados: Zúrich, Alpes Suizos y Appenzell. La mejor forma de conocer Suiza con un descuento especial del 20%.",
    location: "Zúrich, Alpes y Appenzell",
    duration: "3 días",
    max_people: 6,
    price: 1680,
    image_url: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
    images: [
      "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
      "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png"
    ],
    features: [
      "3 tours privados: Zúrich, Alpes y Appenzell",
      "Descuento del 20% sobre el precio individual",
      "Guía privado en español en todos los tours",
      "Transporte privado",
      "Flexibilidad en las fechas",
      "Atención personalizada"
    ]
  },
  "personalizado": {
    id: "personalizado",
    title: "Tour Personalizado",
    description: "Crea tu propio tour a medida en Suiza. Tú eliges los destinos, horarios y actividades según tus preferencias. Un viaje 100% adaptado a tus necesidades para que disfrutes de Suiza a tu manera.",
    location: "Toda Suiza",
    duration: "A definir",
    max_people: 8,
    price: 750,
    image_url: "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
    images: [
      "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
      "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
      "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png"
    ],
    features: [
      "Itinerario totalmente personalizado",
      "Asesoramiento experto para planificar la ruta",
      "Guía privado en español",
      "Transporte privado",
      "Flexibilidad total de horarios",
      "Reservas adicionales según necesidades"
    ]
  }
};

export const useTourDetailData = (tourId?: string) => {
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Simulamos una carga de datos desde una API
    const fetchTour = async () => {
      setLoading(true);
      
      try {
        // Pequeña demora para simular una llamada a API
        await new Promise(resolve => setTimeout(resolve, 300));
        
        if (!tourId) {
          throw new Error('ID de tour no especificado');
        }
        
        const foundTour = toursData[tourId];
        
        if (!foundTour) {
          throw new Error(`No se encontró el tour con ID: ${tourId}`);
        }
        
        // Agregamos un timestamp a las imágenes para evitar problemas de caché
        if (foundTour.images) {
          foundTour.images = foundTour.images.map(img => img);
        }
        
        setTour(foundTour);
        setError(null);
      } catch (err) {
        console.error("Error al cargar el tour:", err);
        setError(err instanceof Error ? err : new Error('Error desconocido al cargar el tour'));
        setTour(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTour();
  }, [tourId]);

  return { tour: tour as Tour, loading, error };
};
