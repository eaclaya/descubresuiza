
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
  Snowflake,
  CheckCircle2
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
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { 
  Collapsible, 
  CollapsibleContent, 
  CollapsibleTrigger 
} from "@/components/ui/collapsible";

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
  // Modificamos esta línea para asegurar que coincida con la URL de zurich
  if (tourId === 'zurich' || tourId === '485042ff-9395-45ba-bae3-8f0926312733') {
    return {
      id: "zurich",
      title: "Tour de Zúrich",
      subtitle: "Descubre la esencia de la ciudad más vibrante de Suiza",
      description: "Descubre la belleza y el encanto de Zúrich con nuestro exclusivo tour. Iniciaremos el día visitando las impresionantes Cascadas del Rin, las cataratas más grandes de Europa, donde podrás admirar su majestuosidad y poder. A continuación, recorreremos a pie la vibrante ciudad de Zúrich, explorando sus calles adoquinadas y monumentos históricos, desde la Bahnhofstrasse hasta el casco antiguo, para que te sumerjas en su rica historia y ambiente único. \n\nDespués de una pausa para almorzar en un acogedor restaurante local, nos dirigiremos a la famosa fábrica de chocolate Lindt, donde aprenderás sobre el proceso de elaboración del chocolate y disfrutarás de una degustación exclusiva. Para finalizar, te llevaremos de regreso a tu hotel, asegurándonos de que vivas una jornada llena de recuerdos memorables. \n\nHablamos inglés y español para garantizar una comunicación fluida durante todo el recorrido. Además, personalizamos el itinerario según las preferencias de nuestros clientes; aunque tenemos un guion de viaje, nos adaptamos a tus gustos y necesidades. Nuestros tours se realizan en grupos pequeños (máximo 7 personas) para ofrecer una experiencia íntima y personalizada.",
      duration: "8 horas",
      location: "Zúrich, Suiza",
      maxPeople: 7,
      rating: 4.9,
      reviewsCount: 28,
      languages: ["Español", "Inglés", "Alemán"],
      activities: ["Visita guiada", "Degustación", "Paseo fluvial"],
      mainImage: "/lovable-uploads/f631900b-3286-4944-b4ad-ccb10ca790c9.png",
      images: [
        "/lovable-uploads/f631900b-3286-4944-b4ad-ccb10ca790c9.png",
        "/lovable-uploads/fd794002-121c-439b-ade9-bda9c734a8b3.png",
        "/lovable-uploads/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png",
        "/lovable-uploads/db214420-a0c1-488d-b6a5-2cd59508991e.png",
        "/lovable-uploads/8b9e4e47-c0a9-4a8a-9f2f-38a3969ea18b.png",
        "/lovable-uploads/53133489-b160-4d46-a2b8-788d35bdf2f6.png",
        "/lovable-uploads/8af22347-7a90-405e-9a8b-790e7c592700.png"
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
          duration: "1 hora",
          description: "Comenzamos el día con una visita a las impresionantes Cascadas del Rin, donde podrás admirar la fuerza y la belleza de estas majestuosas cataratas.",
          imageUrl: "/lovable-uploads/8af22347-7a90-405e-9a8b-790e7c592700.png",
          rating: 4.8,
          reviewCount: 156,
          includesEntry: true
        },
        {
          id: "zurich-centro",
          title: "Recorrido por Zúrich",
          duration: "2 horas",
          description: "Continuamos con una visita a pie por la ciudad, recorriendo calles históricas y monumentos emblemáticos como la Bahnhofstrasse y el casco antiguo.",
          imageUrl: "/lovable-uploads/f631900b-3286-4944-b4ad-ccb10ca790c9.png",
          rating: 4.9,
          reviewCount: 87,
          includesEntry: false
        },
        {
          id: "parada-almuerzo",
          title: "Parada para Comer",
          duration: "1 hora",
          description: "Hacemos una pausa en un restaurante local para que disfrutes de la auténtica gastronomía suiza.",
          imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1170&auto=format&fit=crop",
          rating: 4.6,
          reviewCount: 95,
          includesEntry: false
        },
        {
          id: "fabrica-lindt",
          title: "Fábrica de Chocolate Lindt",
          duration: "2 horas",
          description: "Visitamos la famosa fábrica, donde conocerás el proceso de fabricación del chocolate y disfrutarás de degustaciones.",
          imageUrl: "https://images.unsplash.com/photo-1621373284550-7f274472c327?q=80&w=1074&auto=format&fit=crop",
          rating: 4.7,
          reviewCount: 134,
          includesEntry: true
        },
        {
          id: "regreso-hotel",
          title: "Regreso al Hotel",
          duration: "1 hora",
          description: "Finalizamos el día llevando de regreso a los clientes a su hotel en Zúrich, asegurándonos de que hayan disfrutado de cada momento.",
          imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1170&auto=format&fit=crop",
          rating: 4.9,
          reviewCount: 72,
          includesEntry: false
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
        "Propina"
      ],
    };
  }
  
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

  return {
    id: "default",
    title: "Tour no encontrado",
    description: "Lo sentimos, el tour que buscas no está disponible actualmente.",
    duration: "N/A",
    features: []
  };
};

interface TourImagesProps {
  images: string[];
  title: string;
}

interface TourPricingProps {
  tourPlans: TourData['tourPlans'];
  tourId: string;
  tourTitle: string;
}

interface TourBookingFormProps {
  tourId: string;
  tourTitle: string;
}

const TourDetail = ({ tourId: propsTourId }: { tourId?: string }) => {
  const params = useParams();
  const { toast } = useToast();
  
  const tourId = propsTourId || params.id || "";
  
  const [tour, setTour] = useState<TourData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [activeTab, setActiveTab] = useState("descripcion");
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  
  useEffect(() => {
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
  
  if (!tour) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="text-center py-10">
            <h1 className="text-3xl font-bold text-red-600">Tour no encontrado</h1>
            <p className="mt-4 text-gray-600">Lo sentimos, el tour que estás buscando no existe o ha sido eliminado.</p>
            <Button className="mt-6">
              <Link to="/tours">Ver todos los tours</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <Breadcrumb className="mb-6">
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
          
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">{tour.title}</h1>
            {tour.subtitle && (
              <p className="mt-2 text-xl text-gray-600">{tour.subtitle}</p>
            )}
            
            <div className="flex flex-wrap items-center gap-4 mt-4">
              {tour.duration && (
                <div className="flex items-center text-gray-600">
                  <Clock className="w-5 h-5 mr-1" />
                  <span>{tour.duration}</span>
                </div>
              )}
              
              {tour.location && (
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-1" />
                  <span>{tour.location}</span>
                </div>
              )}
              
              {tour.maxPeople && (
                <div className="flex items-center text-gray-600">
                  <Users className="w-5 h-5 mr-1" />
                  <span>Máx. {tour.maxPeople} personas</span>
                </div>
              )}
              
              {tour.languages && tour.languages.length > 0 && (
                <div className="flex items-center text-gray-600">
                  <Languages className="w-5 h-5 mr-1" />
                  <span>{tour.languages.join(", ")}</span>
                </div>
              )}
              
              {tour.rating && (
                <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(tour.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} 
                      />
                    ))}
                  </div>
                  <span className="ml-1 text-gray-600">
                    {tour.rating.toFixed(1)} {tour.reviewsCount && `(${tour.reviewsCount})`}
                  </span>
                </div>
              )}
            </div>
          </div>
          
          <div className="mb-8">
            {tour.images && <TourImages images={tour.images} title={tour.title} />}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Tabs defaultValue="descripcion" value={activeTab} onValueChange={setActiveTab} className="mb-8">
                <TabsList className="w-full grid grid-cols-3 mb-4">
                  <TabsTrigger value="descripcion">Descripción</TabsTrigger>
                  <TabsTrigger value="itinerario">Itinerario</TabsTrigger>
                  <TabsTrigger value="incluido">Incluido/No incluido</TabsTrigger>
                </TabsList>
                
                <TabsContent value="descripcion" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Sobre este tour</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <div className={`prose max-w-none ${!showFullDescription ? "line-clamp-5" : ""}`}>
                          <p>{tour.description}</p>
                        </div>
                        {tour.description.length > 300 && (
                          <button 
                            onClick={() => setShowFullDescription(!showFullDescription)} 
                            className="flex items-center mt-2 text-red-600 hover:text-red-800 font-medium"
                          >
                            {showFullDescription ? (
                              <>Mostrar menos <ChevronUp className="ml-1 w-4 h-4" /></>
                            ) : (
                              <>Mostrar más <ChevronDown className="ml-1 w-4 h-4" /></>
                            )}
                          </button>
                        )}
                      </div>
                      
                      {tour.features && tour.features.length > 0 && (
                        <div className="mt-6">
                          <h3 className="font-semibold text-lg mb-3">Características del tour</h3>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {tour.features.map((feature, index) => (
                              <li key={index} className="flex items-start">
                                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  
                  {tour.activities && tour.activities.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Actividades</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {tour.activities.map((activity, index) => (
                            <Badge key={index} variant="secondary" className="text-sm py-1.5">
                              {activity}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                  
                  {tour.location && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Ubicación</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {tour.lat && tour.lng && (
                          <TourMap lat={tour.lat} lng={tour.lng} zoom={10} locations={[]} />
                        )}
                      </CardContent>
                    </Card>
                  )}
                  
                  {tour.faq && tour.faq.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Preguntas frecuentes</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {tour.faq.map((faq, index) => (
                            <Collapsible key={index} className="border-b pb-2 last:border-b-0">
                              <CollapsibleTrigger className="flex justify-between items-center w-full py-2 text-left font-medium hover:text-red-600">
                                {faq.question}
                                <ChevronDown className="w-5 h-5" />
                              </CollapsibleTrigger>
                              <CollapsibleContent className="pt-2 pb-4 text-gray-600">
                                {faq.answer}
                              </CollapsibleContent>
                            </Collapsible>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
                
                <TabsContent value="itinerario">
                  <Card>
                    <CardHeader>
                      <CardTitle>Itinerario detallado</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {tour.stops && tour.stops.length > 0 ? (
                        <TourItinerary stops={tour.stops} />
                      ) : (
                        <p className="text-gray-600 italic">No hay información de itinerario disponible para este tour.</p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="incluido">
                  <Card>
                    <CardHeader>
                      <CardTitle>¿Qué incluye este tour?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h3 className="font-semibold text-lg mb-3 flex items-center text-green-600">
                            <CheckCircle2 className="w-5 h-5 mr-2" />
                            Incluido
                          </h3>
                          {tour.includedServices && tour.includedServices.length > 0 ? (
                            <ul className="space-y-2">
                              {tour.includedServices.map((service, index) => (
                                <li key={index} className="flex items-start">
                                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                  <span>{service}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-gray-500 italic">No hay información disponible.</p>
                          )}
                        </div>
                        
                        <div>
                          <h3 className="font-semibold text-lg mb-3 flex items-center text-gray-500">
                            <ChevronDown className="w-5 h-5 mr-2" />
                            No incluido
                          </h3>
                          {tour.notIncludedServices && tour.notIncludedServices.length > 0 ? (
                            <ul className="space-y-2">
                              {tour.notIncludedServices.map((service, index) => (
                                <li key={index} className="flex items-start text-gray-600">
                                  <span className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5">-</span>
                                  <span>{service}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-gray-500 italic">No hay información disponible.</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
            
            <div className="space-y-6">
              <Card className="sticky top-6">
                <CardHeader className="pb-3">
                  <CardTitle>Reserva este tour</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {tour.tourPlans && (
                    <TourPricing 
                      tourPlans={tour.tourPlans} 
                      tourId={tour.id} 
                      tourTitle={tour.title} 
                    />
                  )}
                  
                  <TourBookingForm 
                    tourId={tour.id} 
                    tourTitle={tour.title} 
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      {showScrollToTop && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-all z-10"
          aria-label="Volver arriba"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
      
      <Footer />
    </div>
  );
};

export default TourDetail;
