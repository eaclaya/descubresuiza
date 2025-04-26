
// Tour data for the application

interface Tour {
  id: string;
  title: string;
  description: string;
  duration: string;
  location: string;
  max_people: number;
  rating?: number;
  reviewsCount?: number;
  images: string[];
  price: number;
  lat?: number;
  lng?: number;
  zoom?: number;
  features?: string[];
}

export const toursData: Tour[] = [
  {
    id: "zurich",
    title: "Tour de Zúrich",
    description: "Tour por Zúrich con Descubre Suiza. Visita los principales atractivos, Cascadas del Rin y Fábrica de Chocolate Lindt con guías expertos en español.",
    duration: "8 horas",
    location: "Zúrich",
    max_people: 8,
    rating: 4.9,
    reviewsCount: 87,
    images: [
      "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
      "/lovable-uploads/785b037e-217d-45d4-8466-ca2abc689215.jpg",
      "/lovable-uploads/30fe4fe5-3b6c-45ba-a6ae-132d4d5ff06e.jpg"
    ],
    price: 290,
    lat: 47.3769,
    lng: 8.5417,
    zoom: 12,
    features: [
      "Visita guiada por el centro histórico de Zúrich",
      "Traslado a las impresionantes Cataratas del Rin",
      "Tour por la fábrica de chocolate Lindt",
      "Guía privado experto",
      "Transporte cómodo incluido",
      "Tickets de entrada incluidos"
    ]
  },
  {
    id: "alpes",
    title: "Tour Alpes Suizos",
    description: "Descubre Suiza ofrece tours privados por los Alpes Suizos. Visita Grindelwald, Lauterbrunnen, Lago Lungern y Cataratas Giessbach con guías expertos en español.",
    duration: "10 horas",
    location: "Alpes Suizos",
    max_people: 6,
    rating: 5.0,
    reviewsCount: 124,
    images: [
      "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      "/lovable-uploads/2eb2692f-ad71-4f0f-99a0-01bc746517c8.jpg",
      "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg"
    ],
    price: 350,
    lat: 46.6863,
    lng: 8.0472,
    zoom: 10,
    features: [
      "Visita a los pueblos de Grindelwald y Lauterbrunnen",
      "Recorrido por el espectacular Lago Lungern",
      "Parada en las hermosas Cataratas de Giessbach",
      "Guía privado con amplio conocimiento local",
      "Transporte en vehículo espacioso y cómodo",
      "Tiempo libre para fotos y exploración personal"
    ]
  },
  {
    id: "appenzell",
    title: "Tour de Appenzell",
    description: "Descubre Suiza te lleva a Appenzell, la Suiza más auténtica. Tour privado con visitas a Kronberg Schlitteln, Brauerei Locher y Chocolarium. Guía local experto en español.",
    duration: "9 horas",
    location: "Appenzell",
    max_people: 6,
    rating: 4.8,
    reviewsCount: 56,
    images: [
      "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
      "/lovable-uploads/f4bdb2a3-3109-430d-bb06-da8c2b1bf2c5.jpg",
      "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
    ],
    price: 320,
    lat: 47.3336,
    lng: 9.4094,
    zoom: 12,
    features: [
      "Visita al pintoresco pueblo tradicional de Appenzell",
      "Experiencia en Kronberg Schlitteln",
      "Tour guiado por la cervecería Brauerei Locher",
      "Visita al delicioso Chocolarium con degustación",
      "Guía privado especializado en cultura suiza tradicional",
      "Transporte en vehículo privado durante todo el día"
    ]
  },
  {
    id: "pack",
    title: "Pack Promocional 3 Tours",
    description: "Pack exclusivo de 3 tours privados en Suiza. Visita Zúrich, los Alpes Suizos y Appenzell con guías expertos. Ahorra hasta un 20% con nuestro paquete promocional.",
    duration: "3 días",
    location: "Zúrich, Alpes Suizos, Appenzell",
    max_people: 6,
    rating: 5.0,
    reviewsCount: 36,
    images: [
      "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
      "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
      "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
    ],
    price: 799,
    features: [
      "Tres tours en días consecutivos: Zúrich, Alpes y Appenzell",
      "20% de descuento sobre el precio individual de los tours",
      "Guías privados expertos para cada destino",
      "Transporte privado incluido en todos los recorridos",
      "Entradas a todas las atracciones incluidas",
      "Planificación personalizada según tus preferencias"
    ]
  }
];
