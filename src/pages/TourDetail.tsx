
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TourMap from "@/components/tours/TourMap";
import TourItinerary from "@/components/tours/TourItinerary";
import TourImages from "@/components/tours/TourImages";
import TourPricing from "@/components/tours/TourPricing";
import TourBookingForm from "@/components/tours/TourBookingForm";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  CalendarCheck,
  Clock,
  MapPin,
  Users,
  Star,
  Heart,
  Share2,
  Camera,
  Compass,
  Coffee,
  Sun,
  Footprints,
  Bus,
  PhoneCall,
  Mail,
  MessageCircle,
  ChevronUp,
  ChevronDown,
  Languages,
  Snow
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";

// Importar tipo de datos de los tours
interface TourData {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  price?: number;
  regularPrice?: number;
  duration: string;
  location?: string;
  maxPeople?: number;
  rating?: number;
  reviewsCount?: number;
  images?: string[];
  mainImage?: string;
  features?: string[];
  lat?: number;
  lng?: number;
  languages?: string[];
  activities?: string[];
  tourPlans?: {
    group?: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
  faq?: Array<{ question: string; answer: string }>;
  stops?: Array<{
    id: string;
    title: string;
    duration: string;
    description: string;
    imageUrl?: string;
    rating?: number;
    reviewCount?: number;
    includesEntry?: boolean;
  }>;
  includedServices?: string[];
  notIncludedServices?: string[];
}

const getTourData = (tourId: string): TourData => {
  // Tour de Zúrich
  if (tourId === 'zurich') {
    return {
      id: "zurich",
      title: "Tour de Zúrich",
      subtitle: "Descubre la esencia de la ciudad más vibrante de Suiza",
      description: "Descubre Zúrich, la ciudad más grande de Suiza, en un tour completo que combina historia, cultura, gastronomía y naturaleza. Visitaremos las imponentes Cataratas del Rin, realizaremos un paseo por el centro histórico de Zúrich, y conoceremos la fábrica de chocolate Lindt para una experiencia dulce e inolvidable.",
      duration: "8 horas",
      location: "Zúrich, Suiza",
      maxPeople: 7,
      rating: 4.9,
      reviewsCount: 28,
      languages: ["Español", "Inglés", "Alemán"],
      activities: ["Visita guiada", "Degustación", "Paseo fluvial"],
      mainImage: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
      images: [
        "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
        "https://images.unsplash.com/photo-1610547189313-1fbea2dcd059?q=80&w=1170&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?q=80&w=1074&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1549666269-d5a7d4e1bce6?q=80&w=1170&auto=format&fit=crop"
      ],
      features: [
        "Visita a las Cascadas del Rin", 
        "Recorrido a pie por Zúrich", 
        "Visita a la Fábrica de Chocolate Lindt",
        "Transporte privado con aire acondicionado",
        "Guía local experto multilingüe"
      ],
      lat: 47.3769,
      lng: 8.5417,
      tourPlans: {
        group: { regular: 195, discount: 170 },
        private: { regular: 850, discount: 750 },
        photoSession: { regular: 1200, discount: 1050 }
      },
      faq: [
        {
          question: "¿Está incluido el almuerzo?",
          answer: "No, el almuerzo no está incluido, pero haremos una parada en un lugar con varias opciones gastronómicas donde podrás elegir según tus preferencias."
        },
        {
          question: "¿Es adecuado para niños?",
          answer: "Sí, este tour es apto para todas las edades. Los niños suelen disfrutar especialmente de la visita a la fábrica de chocolate Lindt."
        },
        {
          question: "¿Qué debo llevar?",
          answer: "Recomendamos ropa y calzado cómodo, protección solar, una botella de agua y, según la temporada, un paraguas o impermeable."
        },
        {
          question: "¿El precio incluye las entradas?",
          answer: "Sí, el precio incluye la entrada a la fábrica de chocolate Lindt y a las Cascadas del Rin."
        }
      ],
      stops: [
        {
          id: "cascadas-rin",
          title: "Cascadas del Rin",
          duration: "1.5 horas",
          description: "Visita a las impresionantes Cataratas del Rin, las cataratas más grandes de Europa, donde podrás admirar la fuerza de la naturaleza y tomar fotografías espectaculares. Realizaremos un paseo panorámico y tendrás tiempo para explorar los miradores.",
          imageUrl: "https://images.unsplash.com/photo-1578254954834-399d757e882e?q=80&w=1074&auto=format&fit=crop",
          rating: 4.8,
          reviewCount: 156,
          includesEntry: true
        },
        {
          id: "zurich-centro",
          title: "Recorrido por el Centro de Zúrich",
          duration: "3 horas",
          description: "Paseo guiado por el centro histórico de Zúrich, donde conoceremos sus principales atracciones como la Bahnhofstrasse, considerada una de las calles comerciales más exclusivas del mundo, la Iglesia de Grossmünster, y el pintoresco barrio de Niederdorf.",
          imageUrl: "https://images.unsplash.com/photo-1637159125558-10a1db3bd581?q=80&w=1064&auto=format&fit=crop",
          rating: 4.9,
          reviewCount: 87,
          includesEntry: false
        },
        {
          id: "fabrica-lindt",
          title: "Fábrica de Chocolate Lindt",
          duration: "2 horas",
          description: "Visita a la famosa fábrica de chocolate Lindt, donde descubrirás el proceso de elaboración del chocolate suizo y podrás disfrutar de una deliciosa degustación de sus variados productos. Una experiencia dulce y educativa para todos los sentidos.",
          imageUrl: "https://images.unsplash.com/photo-1621373284550-7f274472c327?q=80&w=1074&auto=format&fit=crop",
          rating: 4.7,
          reviewCount: 134,
          includesEntry: true
        }
      ],
      includedServices: [
        "Conexión Wi-Fi a bordo",
        "Vehículo con aire acondicionado",
        "Guía conductor y atención personalizada",
        "Recogida en el hotel",
        "Entrada a la Fábrica de Chocolate Lindt",
        "Entrada a las Cascadas del Rin"
      ],
      notIncludedServices: [
        "Almuerzo",
        "Propina",
        "Actividades opcionales",
        "Seguro de viaje"
      ],
    };
  }
  
  // Tour de los Alpes
  else if (tourId === 'alpes') {
    return {
      id: "alpes",
      title: "Tour de los Alpes Suizos",
      subtitle: "Una aventura por los paisajes más espectaculares de Suiza",
      description: "Descubre los majestuosos Alpes suizos con un recorrido por paisajes impresionantes y los rincones más emblemáticos de la región. Visitaremos el cristalino Lago Lungern, las espectaculares Cataratas de Giessbach, el encantador pueblo alpino de Grindelwald y el impresionante Valle de Lauterbrunnen con sus 72 cascadas.",
      duration: "10 horas",
      location: "Región de los Alpes, Suiza",
      maxPeople: 7,
      rating: 4.8,
      reviewsCount: 22,
      languages: ["Español", "Inglés", "Francés", "Alemán"],
      activities: ["Senderismo", "Fotografía paisajística", "Paseos en teleférico"],
      mainImage: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
      images: [
        "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
        "https://images.unsplash.com/photo-1531958532341-bae9bc530136?q=80&w=1170&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1515387784663-e2e29a23f69e?q=80&w=1074&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1482512006008-9e8e1560b7c2?q=80&w=1169&auto=format&fit=crop"
      ],
      features: [
        "Visita al Lago Lungern", 
        "Cataratas de Giessbach", 
        "Recorrido por Grindelwald",
        "Valle de Lauterbrunnen",
        "Transporte cómodo con vistas panorámicas"
      ],
      lat: 46.6546,
      lng: 8.1090,
      tourPlans: {
        group: { regular: 250, discount: 220 },
        private: { regular: 1100, discount: 950 },
        photoSession: { regular: 1400, discount: 1250 }
      },
      faq: [
        {
          question: "¿Cuál es el nivel de dificultad de las caminatas?",
          answer: "Las caminatas son de nivel fácil a moderado, adaptadas para la mayoría de los visitantes. No se requiere experiencia previa en senderismo."
        },
        {
          question: "¿Cómo es el clima en los Alpes?",
          answer: "El clima en los Alpes puede cambiar rápidamente. Recomendamos llevar ropa abrigada incluso en verano, así como protección para la lluvia."
        },
        {
          question: "¿Es posible ver nieve durante el tour?",
          answer: "Sí, dependiendo de la temporada. En las zonas más elevadas suele haber nieve incluso en verano. En invierno, todo el paisaje estará cubierto de nieve."
        },
        {
          question: "¿Qué tipo de calzado debo usar?",
          answer: "Recomendamos calzado cómodo y cerrado, preferiblemente botas de montaña o zapatillas con buen agarre, ya que caminaremos por diversos terrenos."
        }
      ],
      stops: [
        {
          id: "lago-lungern",
          title: "Lago Lungern",
          duration: "1.5 horas",
          description: "Comenzamos el recorrido en el espectacular Lago Lungern, conocido por sus aguas turquesas y rodeado de imponentes montañas. Tendremos tiempo para pasear por sus orillas, tomar fotografías y disfrutar de la tranquilidad del entorno.",
          imageUrl: "https://images.unsplash.com/photo-1543039625-14cbd3802e7d?q=80&w=1074&auto=format&fit=crop",
          rating: 4.7,
          reviewCount: 89,
          includesEntry: false
        },
        {
          id: "cataratas-giessbach",
          title: "Cataratas de Giessbach",
          duration: "2 horas",
          description: "Visitaremos las impresionantes Cataratas de Giessbach, que caen en 14 etapas hacia el Lago de Brienz. Realizaremos una caminata corta para admirar estas cascadas desde diferentes puntos y veremos el histórico Hotel Giessbach, una joya arquitectónica.",
          imageUrl: "https://images.unsplash.com/photo-1592527261191-c3bec0f5f297?q=80&w=987&auto=format&fit=crop",
          rating: 4.8,
          reviewCount: 104,
          includesEntry: true
        },
        {
          id: "grindelwald",
          title: "Pueblo de Grindelwald",
          duration: "2.5 horas",
          description: "Exploraremos el encantador pueblo alpino de Grindelwald, situado al pie del impresionante Eiger. Tiempo libre para almorzar, comprar recuerdos o tomar el teleférico opcional para disfrutar de panorámicas inigualables de los Alpes.",
          imageUrl: "https://images.unsplash.com/photo-1583149577142-8a698307601f?q=80&w=1169&auto=format&fit=crop",
          rating: 4.9,
          reviewCount: 132,
          includesEntry: false
        },
        {
          id: "lauterbrunnen",
          title: "Valle de Lauterbrunnen",
          duration: "2 horas",
          description: "Finalizamos el día en el espectacular Valle de Lauterbrunnen, conocido como el 'valle de las 72 cascadas'. Admiraremos la cascada de Staubbach y pasearemos por este valle glaciar que inspiró a Tolkien para crear la Tierra Media.",
          imageUrl: "https://images.unsplash.com/photo-1580918354483-2a50f4e9f1b6?q=80&w=1025&auto=format&fit=crop",
          rating: 4.9,
          reviewCount: 156,
          includesEntry: false
        }
      ],
      includedServices: [
        "Transporte en vehículo confortable",
        "Guía de montaña especializado",
        "Wi-Fi a bordo",
        "Botella de agua de cortesía",
        "Entrada a las Cataratas de Giessbach"
      ],
      notIncludedServices: [
        "Almuerzo",
        "Teleféricos opcionales",
        "Propina para el guía",
        "Equipo personal de senderismo"
      ],
    };
  }
  
  // Tour de Appenzell
  else if (tourId === 'appenzell') {
    return {
      id: "appenzell",
      title: "Tour de Appenzell",
      subtitle: "Tradición, naturaleza y autenticidad suiza",
      description: "Disfruta de un día completo de aventura, cultura y gastronomía en la auténtica región suiza de Appenzell, uno de los destinos más pintorescos de Suiza. Experimenta el emocionante tobogán alpino Kronberg Schlitteln, visita el encantador pueblo de Appenzell, descubre la tradicional cervecería local Locher y finaliza con una dulce visita al museo del chocolate Chocolarium.",
      duration: "9 horas",
      location: "Appenzell, Suiza",
      maxPeople: 7,
      rating: 4.7,
      reviewsCount: 16,
      languages: ["Español", "Inglés", "Alemán"],
      activities: ["Aventura", "Gastronomía", "Cultura local"],
      mainImage: "https://images.unsplash.com/photo-1458668383970-8ddd3927deed?q=80&w=1170",
      images: [
        "https://images.unsplash.com/photo-1458668383970-8ddd3927deed?q=80&w=1170",
        "https://images.unsplash.com/photo-1543051932-6ef9fecfbc1a?q=80&w=1170&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1577217534079-41d6bb68ac50?q=80&w=1025&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1578853734077-ba26a2644550?q=80&w=1170&auto=format&fit=crop"
      ],
      features: [
        "Tobogán alpino Kronberg Schlitteln", 
        "Pueblo de Appenzell", 
        "Cervecería Brauerei Locher",
        "Museo del Chocolate Chocolarium",
        "Gastronomía local"
      ],
      lat: 47.3333,
      lng: 9.4000,
      tourPlans: {
        group: { regular: 205, discount: 180 },
        private: { regular: 850, discount: 750 },
        photoSession: { regular: 1200, discount: 1050 }
      },
      faq: [
        {
          question: "¿En qué épocas del año está disponible el tobogán alpino?",
          answer: "El tobogán alpino Kronberg Schlitteln está generalmente disponible desde mayo hasta octubre, dependiendo de las condiciones climáticas. En caso de no estar operativo, se ofrecerá una actividad alternativa."
        },
        {
          question: "¿Qué tipo de ropa se recomienda?",
          answer: "Recomendamos ropa cómoda y abrigada, así como calzado adecuado para caminar. Incluso en verano, las temperaturas en la montaña pueden ser frescas."
        },
        {
          question: "¿Hay opciones para vegetarianos o personas con restricciones dietéticas?",
          answer: "Sí, hay opciones para diferentes preferencias alimenticias. Por favor, infórmanos con antelación sobre cualquier restricción dietética."
        },
        {
          question: "¿Se puede comprar queso y chocolate para llevar?",
          answer: "Sí, tanto en Appenzell como en el Chocolarium tendrás la oportunidad de comprar productos locales como queso y chocolate para llevar."
        }
      ],
      stops: [
        {
          id: "kronberg-schlitteln",
          title: "Tobogán Alpino Kronberg Schlitteln",
          duration: "2 horas",
          description: "Comienza el día con una emocionante actividad en Kronberg Schlitteln en Jakobsbad. Este tobogán alpino ofrece diversión y adrenalina con vistas panorámicas impresionantes. Una experiencia única para todas las edades que te hará sentir la emoción de deslizarte por los Alpes suizos.",
          imageUrl: "https://images.unsplash.com/photo-1548124542-8b6381d17c94?q=80&w=1170&auto=format&fit=crop",
          rating: 4.8,
          reviewCount: 67,
          includesEntry: true
        },
        {
          id: "pueblo-appenzell",
          title: "Pueblo de Appenzell",
          duration: "2.5 horas",
          description: "Explora las pintorescas calles del tradicional pueblo de Appenzell, famoso por sus casas coloridas y fachadas pintadas. Descubrirás tiendas de artesanía local, la plaza central con su ayuntamiento histórico y tendrás tiempo para disfrutar del ambiente auténtico de este rincón suizo.",
          imageUrl: "https://images.unsplash.com/photo-1584813506063-44ef447301a8?q=80&w=1170&auto=format&fit=crop",
          rating: 4.7,
          reviewCount: 93,
          includesEntry: false
        },
        {
          id: "cerveceria-locher",
          title: "Cervecería Brauerei Locher",
          duration: "1.5 horas",
          description: "Visita a la tradicional cervecería Brauerei Locher, donde se produce la famosa cerveza Appenzeller. Conocerás el proceso de elaboración artesanal que mantiene más de 130 años de tradición y podrás degustar algunas de sus variedades más emblemáticas.",
          imageUrl: "https://images.unsplash.com/photo-1585959304940-e912098302d9?q=80&w=1022&auto=format&fit=crop",
          rating: 4.6,
          reviewCount: 71,
          includesEntry: true
        },
        {
          id: "chocolarium",
          title: "Museo del Chocolate Chocolarium",
          duration: "2 horas",
          description: "Finaliza el día con una dulce visita al Chocolarium, un fascinante museo interactivo donde descubrirás todos los secretos del chocolate suizo. Podrás participar en talleres, conocer el proceso de elaboración y, por supuesto, disfrutar de deliciosas degustaciones.",
          imageUrl: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=1169&auto=format&fit=crop",
          rating: 4.9,
          reviewCount: 108,
          includesEntry: true
        }
      ],
      includedServices: [
        "Transporte privado con aire acondicionado",
        "Guía local experto",
        "Entrada al tobogán alpino Kronberg",
        "Visita y degustación en la Cervecería Locher",
        "Entrada al Chocolarium con degustación",
        "Wi-Fi a bordo"
      ],
      notIncludedServices: [
        "Almuerzo",
        "Bebidas adicionales",
        "Artículos de compra personal",
        "Propina para el guía"
      ],
    };
  }

  // Pack Promocional
  else if (tourId === 'pack') {
    return {
      id: "pack",
      title: "Pack Promocional 3 Tours Privados",
      subtitle: "Zúrich, Alpes y Appenzell - La experiencia suiza definitiva",
      description: "¡Descubre lo mejor de Suiza en tan solo 3 días con nuestro exclusivo pack promocional! Este paquete está diseñado para ofrecerte una experiencia completa y variada, combinando lo mejor de la ciudad, la majestuosidad de los Alpes y la autenticidad de la Suiza rural en Appenzell.",
      duration: "3 días",
      location: "Zúrich, Alpes y Appenzell, Suiza",
      maxPeople: 6,
      rating: 5.0,
      reviewsCount: 8,
      languages: ["Español", "Inglés", "Alemán", "Francés"],
      activities: ["Visitas culturales", "Aventura en montaña", "Gastronomía", "Fotografía"],
      mainImage: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
      images: [
        "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
        "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
        "https://images.unsplash.com/photo-1458668383970-8ddd3927deed?q=80&w=1170",
        "https://images.unsplash.com/photo-1612870232378-1cd236255416?q=80&w=1087&auto=format&fit=crop"
      ],
      features: [
        "Tour privado por Zúrich", 
        "Exploración de los Alpes Suizos", 
        "Descubrimiento de Appenzell",
        "Actividades y entradas incluidas",
        "Guía exclusivo multilingüe los 3 días"
      ],
      lat: 47.3769,
      lng: 8.5417,
      tourPlans: {
        private: { regular: 2550, discount: 1850 },
        photoSession: { regular: 3200, discount: 2450 }
      },
      faq: [
        {
          question: "¿Dónde se aloja durante los 3 días?",
          answer: "El pack no incluye alojamiento, lo que te da la flexibilidad de elegir tu hotel según tus preferencias y presupuesto. Podemos recogerte cada día en tu hotel en Zúrich y te traeremos de vuelta al finalizar cada jornada."
        },
        {
          question: "¿Es posible personalizar algunos aspectos del itinerario?",
          answer: "Sí, aunque tenemos un itinerario establecido, podemos hacer pequeñas modificaciones para adaptarnos a tus intereses específicos. Por favor, comunícanos tus preferencias con antelación."
        },
        {
          question: "¿Qué incluye la opción con fotógrafo?",
          answer: "La opción con fotógrafo incluye un profesional que te acompañará durante los 3 días para capturar los mejores momentos de tu experiencia. Recibirás todas las fotos editadas digitalmente después del tour."
        },
        {
          question: "¿Cuál es la mejor época del año para realizar este pack?",
          answer: "El pack está disponible durante todo el año. Cada temporada ofrece una perspectiva diferente de Suiza: primavera con flores alpinas, verano con días largos, otoño con colores espectaculares e invierno con paisajes nevados."
        }
      ],
      stops: [
        {
          id: "dia-1-zurich",
          title: "Día 1: Tour por Zúrich",
          duration: "8 horas",
          description: "Comenzamos nuestro programa de 3 días con una completa visita a Zúrich y sus alrededores. Visitaremos las impresionantes Cataratas del Rin, recorreremos el centro histórico de la ciudad y disfrutaremos de una deliciosa experiencia en la fábrica de chocolate Lindt.",
          imageUrl: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
          rating: 4.9,
          reviewCount: 28,
          includesEntry: true
        },
        {
          id: "dia-2-alpes",
          title: "Día 2: Tour por los Alpes Suizos",
          duration: "10 horas",
          description: "El segundo día nos aventuramos hacia los majestuosos Alpes suizos. Visitaremos el cristalino Lago Lungern, las Cataratas de Giessbach, el encantador pueblo de Grindelwald y el impresionante Valle de Lauterbrunnen con sus 72 cascadas.",
          imageUrl: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
          rating: 4.8,
          reviewCount: 22,
          includesEntry: true
        },
        {
          id: "dia-3-appenzell",
          title: "Día 3: Tour por Appenzell",
          duration: "9 horas",
          description: "Finalizamos nuestro programa de 3 días descubriendo la auténtica Suiza rural en Appenzell. Disfrutaremos del emocionante tobogán alpino Kronberg, visitaremos el pintoresco pueblo, conoceremos la tradicional cervecería local y culminaremos con una dulce experiencia en el museo del chocolate.",
          imageUrl: "https://images.unsplash.com/photo-1458668383970-8ddd3927deed?q=80&w=1170",
          rating: 4.7,
          reviewCount: 16,
          includesEntry: true
        }
      ],
      includedServices: [
        "Conexión Wi-Fi a bordo",
        "Vehículo con aire acondicionado",
        "Guía conductor multilingüe (inglés, español y alemán)",
        "Recogida y regreso al hotel en Zúrich",
        "Todas las entradas mencionadas en el itinerario",
        "Botella de agua de cortesía"
      ],
      notIncludedServices: [
        "Comidas (almuerzo, cena y desayuno)",
        "Teleféricos opcionales",
        "Propina para el guía",
        "Alojamiento",
        "Seguro de viaje"
      ],
    };
  }

  // Tour predeterminado si no se encuentra
  return {
    id: "default",
    title: "Tour no encontrado",
    description: "Lo sentimos, el tour que buscas no está disponible actualmente.",
    duration: "N/A",
    features: []
  };
};

const TourDetail = ({ tourId: propsTourId }: { tourId?: string }) => {
  const params = useParams();
  const { toast } = useToast();
  
  // Usar el ID del tour desde props (si existe) o desde los parámetros de URL
  const tourId = propsTourId || params.id || "";
  
  const [tour, setTour] = useState<TourData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [activeTab, setActiveTab] = useState("descripcion");
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  
  // Obtener los datos del tour basado en el ID
  useEffect(() => {
    // Asegurar que esta scroll al tope de la página cuando se cargue el componente
    window.scrollTo(0, 0);
    
    try {
      const tourData = getTourData(tourId);
      setTour(tourData);
    } catch (error) {
      console.error("Error al cargar los datos del tour:", error);
    } finally {
      setLoading(false);
    }
  }, [tourId]);
  
  // Mostrar botón de "scroll to top" cuando el usuario baje un poco
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollToTop(window.scrollY > 300);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  
  // Si está cargando, mostrar un esqueleto de carga
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  // Si no se encuentra el tour, mostrar mensaje de error
  if (!tour) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center h-64">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Tour no encontrado</h2>
            <p className="text-gray-600 mb-6">Lo sentimos, el tour que estás buscando no está disponible.</p>
            <Link to="/tours">
              <Button className="bg-red-600 hover:bg-red-700">Ver todos los tours</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Compartir tour
  const handleShareTour = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: tour.title,
          text: tour.subtitle || tour.description.slice(0, 100) + "...",
          url: window.location.href
        });
      } catch (err) {
        toast({
          title: "Error al compartir",
          description: "No se pudo compartir el tour. Inténtalo de nuevo más tarde.",
          variant: "destructive"
        });
      }
    } else {
      // Fallback para navegadores que no soportan Web Share API
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "¡Enlace copiado!",
        description: "Enlace copiado al portapapeles. Ya puedes compartirlo.",
      });
    }
  };
  
  // Añadir a favoritos
  const handleAddToFavorites = () => {
    toast({
      title: "¡Añadido a favoritos!",
      description: "El tour ha sido añadido a tu lista de favoritos.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{tour.title} | Descubre Suiza</title>
        <meta name="description" content={tour.description.slice(0, 160)} />
        <meta name="keywords" content={`tour suiza, ${tour.title.toLowerCase()}, turismo suiza, excursiones suiza`} />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-gray-50">
        {/* Hero Section con imagen principal */}
        <section className="relative h-[50vh] bg-gradient-to-r from-red-600 to-red-700 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-70">
            <img 
              src={tour.mainImage || tour.images?.[0]} 
              alt={tour.title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="container mx-auto px-4 h-full flex items-end pb-12 relative z-10">
            <div className="max-w-3xl">
              <motion.h1 
                className="text-4xl md:text-5xl font-bold mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {tour.title}
              </motion.h1>
              {tour.subtitle && (
                <motion.p 
                  className="text-xl md:text-2xl opacity-90 mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {tour.subtitle}
                </motion.p>
              )}
              <motion.div 
                className="flex flex-wrap gap-3 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Badge className="bg-red-500/80 text-white hover:bg-red-600 px-3 py-1 text-sm flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {tour.duration}
                </Badge>
                {tour.maxPeople && (
                  <Badge className="bg-red-500/80 text-white hover:bg-red-600 px-3 py-1 text-sm flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" /> Máx. {tour.maxPeople} personas
                  </Badge>
                )}
                {tour.rating && (
                  <Badge className="bg-amber-500/90 text-white hover:bg-amber-600 px-3 py-1 text-sm flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 fill-white" /> {tour.rating.toFixed(1)} 
                    {tour.reviewsCount && <span className="ml-1">({tour.reviewsCount} reseñas)</span>}
                  </Badge>
                )}
                {tour.languages && tour.languages.length > 0 && (
                  <Badge className="bg-blue-500/80 text-white hover:bg-blue-600 px-3 py-1 text-sm flex items-center gap-1.5">
                    <Languages className="h-3.5 w-3.5" /> {tour.languages.slice(0, 3).join(", ")}
                  </Badge>
                )}
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Breadcrumbs */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-2">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/tours">Tours</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{tour.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
        
        {/* Contenido principal */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Columna izquierda (contenido principal) */}
            <div className="w-full lg:w-2/3 space-y-8">
              {/* Galería de imágenes */}
              {tour.images && tour.images.length > 0 && (
                <TourImages images={tour.images} tourName={tour.title} />
              )}
              
              {/* Pestañas de contenido */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full bg-white border-b mb-6 p-0 h-auto">
                  <div className="container mx-auto flex overflow-x-auto no-scrollbar">
                    <TabsTrigger 
                      value="descripcion" 
                      className="py-4 px-5 font-medium data-[state=active]:border-b-2 data-[state=active]:border-red-600 data-[state=active]:text-red-600 rounded-none"
                    >
                      Descripción
                    </TabsTrigger>
                    <TabsTrigger 
                      value="itinerario" 
                      className="py-4 px-5 font-medium data-[state=active]:border-b-2 data-[state=active]:border-red-600 data-[state=active]:text-red-600 rounded-none"
                    >
                      Itinerario
                    </TabsTrigger>
                    <TabsTrigger 
                      value="ubicacion" 
                      className="py-4 px-5 font-medium data-[state=active]:border-b-2 data-[state=active]:border-red-600 data-[state=active]:text-red-600 rounded-none"
                    >
                      Ubicación
                    </TabsTrigger>
                    <TabsTrigger 
                      value="faq" 
                      className="py-4 px-5 font-medium data-[state=active]:border-b-2 data-[state=active]:border-red-600 data-[state=active]:text-red-600 rounded-none"
                    >
                      Preguntas frecuentes
                    </TabsTrigger>
                  </div>
                </TabsList>
                
                <TabsContent value="descripcion" className="mt-0">
                  <Card className="shadow-sm border-gray-200 overflow-hidden">
                    <CardHeader className="pb-0">
                      <CardTitle className="text-2xl">Sobre este tour</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4">
                      <div className="space-y-6">
                        {/* Descripción */}
                        <div className="relative">
                          <p className={`text-gray-700 leading-relaxed ${!showFullDescription && tour.description.length > 400 ? 'line-clamp-4' : ''}`}>
                            {tour.description}
                          </p>
                          
                          {tour.description.length > 400 && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => setShowFullDescription(!showFullDescription)}
                              className="mt-2 text-red-600"
                            >
                              {showFullDescription ? (
                                <>
                                  <ChevronUp className="h-4 w-4 mr-1" /> Mostrar menos
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="h-4 w-4 mr-1" /> Leer más
                                </>
                              )}
                            </Button>
                          )}
                        </div>
                        
                        {/* Características principales */}
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Lo más destacado del tour</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {tour.features?.map((feature, index) => (
                              <motion.div 
                                key={index} 
                                className="flex items-start gap-2 bg-gray-50 p-3 rounded-md"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                              >
                                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                                <span className="text-gray-700">{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Actividades */}
                        {tour.activities && tour.activities.length > 0 && (
                          <div>
                            <h3 className="font-semibold text-lg mb-3">Actividades incluidas</h3>
                            <div className="flex flex-wrap gap-2">
                              {tour.activities.map((activity, index) => (
                                <Badge key={index} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 px-3 py-1">
                                  {activity}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Idiomas */}
                        {tour.languages && tour.languages.length > 0 && (
                          <div>
                            <h3 className="font-semibold text-lg mb-3">Idiomas disponibles</h3>
                            <div className="flex flex-wrap gap-2">
                              {tour.languages.map((language, index) => (
                                <Badge key={index} variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 px-3 py-1.5 flex items-center gap-1.5">
                                  <Languages className="h-3.5 w-3.5" />
                                  {language}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Guías */}
                        <div className="pt-2">
                          <h3 className="font-semibold text-lg mb-3">Conoce a nuestros guías</h3>
                          <div className="flex gap-4">
                            <HoverCard>
                              <HoverCardTrigger asChild>
                                <Button variant="ghost" className="p-0 h-auto">
                                  <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                                    <AvatarImage src="https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MjY0MjB8MHwxfHNlYXJjaHwxN3x8ZmFjZSUyMHN3aXNzfGVufDB8fHx8MTcxNTcwNzY5NHww&ixlib=rb-4.0.3&q=85" />
                                    <AvatarFallback>LC</AvatarFallback>
                                  </Avatar>
                                </Button>
                              </HoverCardTrigger>
                              <HoverCardContent className="w-80">
                                <div className="flex justify-between space-x-4">
                                  <Avatar>
                                    <AvatarImage src="https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MjY0MjB8MHwxfHNlYXJjaHwxN3x8ZmFjZSUyMHN3aXNzfGVufDB8fHx8MTcxNTcwNzY5NHww&ixlib=rb-4.0.3&q=85" />
                                    <AvatarFallback>LC</AvatarFallback>
                                  </Avatar>
                                  <div className="space-y-1">
                                    <h4 className="text-sm font-semibold">Lucia Clavero</h4>
                                    <p className="text-sm text-gray-500">Guía Certificada de Turismo</p>
                                    <div className="flex items-center pt-1">
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <span className="text-xs text-gray-500 ml-1">(127 tours)</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="mt-2">
                                  <p className="text-sm text-gray-600">Guía local con más de 10 años de experiencia, especializada en historia suiza y montañismo. Habla español, alemán e inglés fluidamente.</p>
                                </div>
                              </HoverCardContent>
                            </HoverCard>
                            
                            <HoverCard>
                              <HoverCardTrigger asChild>
                                <Button variant="ghost" className="p-0 h-auto">
                                  <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                                    <AvatarImage src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MjY0MjB8MHwxfHNlYXJjaHwxfHxtYW4lMjBmYWNlfGVufDB8fHx8MTcxNTcwNzc0M3ww&ixlib=rb-4.0.3&q=85" />
                                    <AvatarFallback>MS</AvatarFallback>
                                  </Avatar>
                                </Button>
                              </HoverCardTrigger>
                              <HoverCardContent className="w-80">
                                <div className="flex justify-between space-x-4">
                                  <Avatar>
                                    <AvatarImage src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MjY0MjB8MHwxfHNlYXJjaHwxfHxtYW4lMjBmYWNlfGVufDB8fHx8MTcxNTcwNzc0M3ww&ixlib=rb-4.0.3&q=85" />
                                    <AvatarFallback>MS</AvatarFallback>
                                  </Avatar>
                                  <div className="space-y-1">
                                    <h4 className="text-sm font-semibold">Marco Schmidt</h4>
                                    <p className="text-sm text-gray-500">Guía Experto en Alpes</p>
                                    <div className="flex items-center pt-1">
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <span className="text-xs text-gray-500 ml-1">(93 tours)</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="mt-2">
                                  <p className="text-sm text-gray-600">Montañista y guía con amplio conocimiento de los Alpes suizos. Experimentado en actividades al aire libre y fotógrafo aficionado. Habla alemán, francés e inglés.</p>
                                </div>
                              </HoverCardContent>
                            </HoverCard>
                            
                            <HoverCard>
                              <HoverCardTrigger asChild>
                                <Button variant="ghost" className="p-0 h-auto">
                                  <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                                    <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MjY0MjB8MHwxfHNlYXJjaHwxM3x8ZmFjZXxlbnwwfHx8fDE3MTU3MDc3NjN8MA&ixlib=rb-4.0.3&q=85" />
                                    <AvatarFallback>SL</AvatarFallback>
                                  </Avatar>
                                </Button>
                              </HoverCardTrigger>
                              <HoverCardContent className="w-80">
                                <div className="flex justify-between space-x-4">
                                  <Avatar>
                                    <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MjY0MjB8MHwxfHNlYXJjaHwxM3x8ZmFjZXxlbnwwfHx8fDE3MTU3MDc3NjN8MA&ixlib=rb-4.0.3&q=85" />
                                    <AvatarFallback>SL</AvatarFallback>
                                  </Avatar>
                                  <div className="space-y-1">
                                    <h4 className="text-sm font-semibold">Sophie Lambert</h4>
                                    <p className="text-sm text-gray-500">Especialista en Cultura Suiza</p>
                                    <div className="flex items-center pt-1">
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                      <Star className="h-3 w-3 text-gray-300" />
                                      <span className="text-xs text-gray-500 ml-1">(41 tours)</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="mt-2">
                                  <p className="text-sm text-gray-600">Historiadora especializada en cultura y tradiciones suizas. Conocedora de la gastronomía local. Habla francés, español e inglés.</p>
                                </div>
                              </HoverCardContent>
                            </HoverCard>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="itinerario" className="mt-0">
                  <Card className="shadow-sm border-gray-200">
                    <CardContent className="p-6">
                      {tour.stops && tour.stops.length > 0 && (
                        <TourItinerary 
                          stops={tour.stops} 
                          includedServices={tour.includedServices}
                          notIncludedServices={tour.notIncludedServices}
                          totalDuration={tour.duration}
                        />
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="ubicacion" className="mt-0">
                  <Card className="shadow-sm border-gray-200">
                    <CardContent className="p-6">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-2xl font-bold mb-4">Ubicación del Tour</h3>
                          {tour.location && (
                            <p className="flex items-center text-gray-700 mb-4">
                              <MapPin className="h-5 w-5 text-red-600 mr-2" /> {tour.location}
                            </p>
                          )}
                        </div>
                        
                        {/* Mapa */}
                        <TourMap 
                          title="Mapa del Tour"
                          lat={tour.lat}
                          lng={tour.lng}
                          zoom={10}
                          locations={[]}
                        />
                        
                        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <h3 className="text-lg font-semibold mb-2 text-blue-800">Información del punto de encuentro</h3>
                          <p className="text-gray-700">El tour comienza con la recogida en tu hotel en {tour.location?.split(',')[0] || 'Suiza'}. Nuestro guía te esperará puntualmente en la recepción a la hora acordada.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="faq" className="mt-0">
                  <Card className="shadow-sm border-gray-200">
                    <CardContent className="p-6">
                      <h3 className="text-2xl font-bold mb-6">Preguntas frecuentes</h3>
                      
                      {tour.faq && tour.faq.length > 0 ? (
                        <div className="space-y-4">
                          {tour.faq.map((item, index) => (
                            <Collapsible key={index}>
                              <div className="border rounded-lg overflow-hidden">
                                <CollapsibleTrigger className="flex items-center justify-between w-full p-4 font-medium text-left bg-gray-50 hover:bg-gray-100">
                                  <h4 className="text-gray-900">{item.question}</h4>
                                  <ChevronDown className="h-4 w-4 text-gray-500 transition-transform ui-open:rotate-180" />
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                  <div className="p-4 border-t">
                                    <p className="text-gray-700">{item.answer}</p>
                                  </div>
                                </CollapsibleContent>
                              </div>
                            </Collapsible>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500">No hay preguntas frecuentes disponibles para este tour.</p>
                      )}
                      
                      <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <h4 className="font-semibold mb-2">¿Tienes más preguntas?</h4>
                        <p className="text-gray-700 mb-4">Contáctanos y te responderemos lo antes posible.</p>
                        <div className="flex flex-wrap gap-3">
                          <a href="tel:+41123456789" className="flex items-center text-gray-700 hover:text-red-600 transition-colors">
                            <PhoneCall className="h-4 w-4 mr-1.5" /> +41 12 345 67 89
                          </a>
                          <a href="mailto:info@descubresuiza.com" className="flex items-center text-gray-700 hover:text-red-600 transition-colors">
                            <Mail className="h-4 w-4 mr-1.5" /> info@descubresuiza.com
                          </a>
                          <a href="/contacto" className="flex items-center text-gray-700 hover:text-red-600 transition-colors">
                            <MessageCircle className="h-4 w-4 mr-1.5" /> Formulario de contacto
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
            
            {/* Columna derecha (formulario de reserva y precio) */}
            <div className="w-full lg:w-1/3 space-y-6">
              <div className="sticky top-20">
                {/* Tarjeta de precio y reserva */}
                {tour.tourPlans && (
                  <Card className="shadow-md border-gray-200 overflow-hidden bg-white">
                    <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
                      <CardTitle className="text-xl">Reserva este tour</CardTitle>
                      <CardDescription className="text-white/90">
                        Precios especiales para grupos
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                      <TourPricing tourPlans={tour.tourPlans} />
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4 p-6 pt-0">
                      <TourBookingForm tourId={tour.id} tourName={tour.title} />
                      
                      <div className="flex items-center justify-between w-full pt-4 border-t border-gray-200">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={handleAddToFavorites}
                          className="flex items-center gap-1"
                        >
                          <Heart className="h-4 w-4" /> Guardar
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={handleShareTour}
                          className="flex items-center gap-1"
                        >
                          <Share2 className="h-4 w-4" /> Compartir
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                )}
                
                {/* Información climática */}
                <Card className="bg-white border border-gray-200 shadow-sm overflow-hidden">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg flex items-center mb-4">
                      <Sun className="h-5 w-5 text-amber-500 mr-2" /> Información climática
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Primavera (Mar-May)</span>
                        <div className="flex items-center">
                          <span className="font-medium">5°C - 18°C</span>
                          <Footprints className="h-4 w-4 ml-2 text-green-600" />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Verano (Jun-Ago)</span>
                        <div className="flex items-center">
                          <span className="font-medium">18°C - 28°C</span>
                          <Sun className="h-4 w-4 ml-2 text-amber-500" />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Otoño (Sep-Nov)</span>
                        <div className="flex items-center">
                          <span className="font-medium">8°C - 20°C</span>
                          <Footprints className="h-4 w-4 ml-2 text-green-600" />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Invierno (Dic-Feb)</span>
                        <div className="flex items-center">
                          <span className="font-medium">-5°C - 5°C</span>
                          <Snow className="h-4 w-4 ml-2 text-blue-500" />
                        </div>
                      </div>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Recomendación:</span> Lleva ropa adecuada para la temporada y siempre un impermeable, ya que el clima alpino puede cambiar rápidamente.
                    </p>
                  </CardContent>
                </Card>
                
                {/* Atención al cliente */}
                <Card className="bg-white border border-gray-200 shadow-sm overflow-hidden">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">¿Necesitas ayuda?</h3>
                    
                    <div className="space-y-3">
                      <a href="tel:+41123456789" className="flex items-center text-gray-700 hover:text-red-600 transition-colors">
                        <PhoneCall className="h-5 w-5 mr-2 text-red-600" /> +41 12 345 67 89
                      </a>
                      <a href="mailto:info@descubresuiza.com" className="flex items-center text-gray-700 hover:text-red-600 transition-colors">
                        <Mail className="h-5 w-5 mr-2 text-red-600" /> info@descubresuiza.com
                      </a>
                      <p className="text-sm text-gray-500 pt-2">
                        Disponibilidad: Lun-Vie 9:00-18:00, Sáb 10:00-14:00
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
        
        {/* CTA para otros tours */}
        <section className="py-16 bg-gradient-to-r from-red-600 to-red-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Descubre más experiencias en Suiza</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Explora nuestra selección completa de tours y encuentra la aventura perfecta para tu visita a Suiza.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/tours">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                  Ver todos los tours
                </Button>
              </Link>
              <Link to="/contacto">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700">
                  Solicitar tour personalizado
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      
      {/* Botón para volver arriba */}
      {showScrollToTop && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 transition-colors z-50"
          aria-label="Volver arriba"
        >
          <ChevronUp className="h-6 w-6" />
        </motion.button>
      )}
    </div>
  );
};

export default TourDetail;
