import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, Check, ChevronRight, Star, MessageCircle, ThumbsUp, Info, MapPin, Clock, Users, Tag, Wifi, Wind, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Calendar } from "@/components/ui/calendar";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TourImages from "@/components/tours/TourImages";
import TourPricing, { TourPlan } from "@/components/tours/TourPricing";
import TourItinerary, { ItineraryStop } from "@/components/tours/TourItinerary";
import AddToCartButton from "@/components/tours/AddToCartButton";

interface SupabaseTour {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  type: string;
  max_people: number;
  rating: number;
  reviews_count: number;
  image_url: string;
  features: string[];
  detailed_description?: string;
  available_dates?: string[];
  created_at: string;
  updated_at: string;
}

interface Review {
  id: string;
  user_name: string;
  avatar_url?: string;
  rating: number;
  comment: string;
  date: string;
  tour_id: string;
  helpful_count?: number;
  images?: string[];
}

interface SupabaseReview {
  id: string;
  tour_id: string;
  comment: string;
  rating: number;
  created_at: string;
  updated_at: string;
  user_id: string;
  user_name?: string;
  avatar_url?: string;
  helpful_count?: number;
  images?: string[];
}

const zurichPhotos = ["/lovable-uploads/580a6fda-cb7f-4aa5-91d2-9deb817528f0.png", "/lovable-uploads/a3fbecb4-68d2-44cd-9dab-9e0ae44f0d72.png", "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png", "/lovable-uploads/86b75341-41fc-4085-8bc6-383fb6a3305b.png", "/lovable-uploads/3a2a2b16-bd91-45ae-a330-6d25b4ccffb0.png", "/lovable-uploads/64588727-f15f-4ad0-815d-ab6371eb72b0.png", "/lovable-uploads/1582afdd-aa9d-4351-8ab9-b274a2ab7ca1.png"];

const alpesPhotos = [
  "/lovable-uploads/9014f779-bd66-4f5a-b681-3b5351876e41.png",
  "/lovable-uploads/0f347d2c-3948-4c40-9748-45af38e83013.png", 
  "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg", 
  "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
  "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
  "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
];

const appenzellPhotos = [
  "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
  "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
  "https://images.unsplash.com/photo-1458668383970-8ddd3927deed?q=80&w=1170",
  "https://images.unsplash.com/photo-1526108761990-ac17a0418da9?q=80&w=1173",
  "https://images.unsplash.com/photo-1595152452853-7d5c13d64a8d?q=80&w=1160"
];

const zurichDetails = {
  id: "zurich",
  title: "Tour de Zúrich, Fábrica de Chocolate Lindt y Cataratas del Rin",
  price: 170,
  duration: "1 día completo (8 horas)",
  rating: 4.9,
  reviewsCount: 28,
  type: "grupal",
  maxPeople: 7,
  description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura y gastronomía en un tour inolvidable que incluye la visita a la Fábrica de Chocolate Lindt y las impresionantes Cataratas del Rin.",
  detailedDescription: `
    <div class="space-y-6">
      <div>
        <h3 class="text-xl font-bold mb-3">Descripción General</h3>
        <p class="mb-4">Descubre la belleza y el encanto de Zúrich con nuestro exclusivo tour. Iniciaremos el día visitando las impresionantes Cascadas del Rin, las cataratas más grandes de Europa, donde podrás admirar su majestuosidad y poder. A continuación, recorreremos a pie la vibrante ciudad de Zúrich, explorando sus calles adoquinadas y monumentos históricos, desde la Bahnhofstrasse hasta el casco antiguo, para que te sumerjas en su rica historia y ambiente único.</p>
        
        <p>Después de una pausa para almorzar en un acogedor restaurante local, nos dirigiremos a la famosa fábrica de chocolate Lindt, donde aprenderás sobre el proceso de elaboración del chocolate y disfrutarás de una degustación exclusiva. Para finalizar, te llevaremos de regreso a tu hotel, asegurándonos de que vivas una jornada llena de recuerdos memorables.</p>
      </div>
      
      <div>
        <h3 class="text-xl font-bold mb-3">Lo que visitaremos</h3>
        <p class="mb-2">Durante nuestro recorrido, visitarás los lugares más emblemáticos de Zúrich, incluyendo:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li><span class="font-medium">Cataratas del Rin:</span> Las cataratas más grandes y potentes de Europa, un espectáculo natural impresionante.</li>
          <li><span class="font-medium">Bahnhofstrasse:</span> La famosa calle comercial de Zúrich, hogar de las tiendas más exclusivas.</li>
          <li><span class="font-medium">Casco Antiguo (Altstadt):</span> Donde descubrirás la historia medieval de la ciudad entre calles adoquinadas y edificios históricos.</li>
          <li><span class="font-medium">Grossmünster:</span> La catedral románica más emblemática de la ciudad, con sus distintivas torres gemelas.</li>
          <li><span class="font-medium">Fraumünster:</span> Iglesia famosa por sus vitrales diseñados por Marc Chagall.</li>
          <li><span class="font-medium">Lago de Zúrich:</span> Una de las joyas naturales de la ciudad.</li>
          <li><span class="font-medium">Lindt Home of Chocolate:</span> El museo y centro de visitantes más dulce de Suiza, con la fuente de chocolate más grande del mundo.</li>
        </ul>
      </div>
      
      <div>
        <h3 class="text-xl font-bold mb-3">Experiencia Premium</h3>
        <p>Hablamos inglés y español para garantizar una comunicación fluida durante todo el recorrido. Además, personalizamos el itinerario según las preferencias de nuestros clientes; aunque tenemos un guion de viaje, nos adaptamos a tus gustos y necesidades. Nuestros tours se realizan en grupos pequeños (máximo 7 personas) para ofrecer una experiencia íntima y personalizada.</p>
      </div>
      
      <div>
        <h3 class="text-xl font-bold mb-3">Nuestro compromiso</h3>
        <p>Nos caracterizamos por proporcionar una experiencia de viaje auténtica, cómoda y enriquecedora. No solo te mostraremos los puntos turísticos, sino que te sumergiremos en la cultura suiza, compartiendo anécdotas y secretos locales que no encontrarás en las guías tradicionales.</p>
      </div>
    </div>
  `,
  features: ["Visita a las Cataratas del Rin", "Recorrido a pie por Zúrich", "Visita a la Fábrica de Chocolate Lindt", "Degustación de chocolate premium", "Guía en español e inglés", "Transporte privado", "Grupos reducidos (máx. 7 personas)", "Conexión WiFi a bordo", "Vehículo con aire acondicionado", "Guía conductor con atención personalizada", "Recogida en el hotel", "Entradas incluidas", "Agua mineral incluida", "Seguro de viaje"],
  images: zurichPhotos,
  availableDates: [],
  plans: [{
    id: "zurich-group",
    name: "Tour de Zúrich (Grupo)",
    regularPrice: 195,
    discountPrice: 170,
    description: "Tour en grupo reducido con guía experto, visitas a todos los puntos destacados y entradas incluidas. Máximo 7 personas.",
    type: "grupal",
    maxPeople: 7,
    isPromoted: true
  }, {
    id: "zurich-private",
    name: "Tour de Zúrich (Privado)",
    regularPrice: 850,
    discountPrice: 750,
    description: "Tour privado exclusivo para tu grupo con recorrido personalizable y atención completamente dedicada. Ideal para familias o grupos de amigos.",
    type: "privado",
    maxPeople: 7
  }, {
    id: "zurich-photo",
    name: "Tour de Zúrich con Sesión Fotográfica",
    regularPrice: 1200,
    discountPrice: 1050,
    description: "Tour privado que incluye sesión fotográfica profesional para capturar tus momentos más especiales en Suiza. 50 fotos editadas incluidas.",
    type: "privado-foto",
    maxPeople: 7
  }],
  itineraryStops: [{
    id: "rheinfallquai",
    title: "Rheinfallquai - Cataratas del Rin",
    duration: "60 minutos",
    description: "Comenzamos el día con una visita a las impresionantes Cascadas del Rin, donde podrás admirar la majestuosidad y el poder de estas cataratas, las más grandes de Europa. Tendrás la oportunidad de tomar fotografías espectaculares y, si el clima lo permite, acercarte a las cataratas en un bote opcional.",
    imageUrl: "/lovable-uploads/64588727-f15f-4ad0-815d-ab6371eb72b0.png",
    rating: 4.7,
    reviewCount: 6123,
    includesEntry: false
  }, {
    id: "zurich-city",
    title: "Zúrich - Tour por la Ciudad",
    duration: "3 horas",
    description: "Continuamos con una visita a pie por la vibrante ciudad de Zúrich. Exploraremos sus calles adoquinadas y monumentos históricos, incluyendo la Bahnhofstrasse, el casco antiguo (Altstadt), el Grossmünster y el Fraumünster con sus famosos vitrales de Marc Chagall. Disfrutarás del ambiente único y la rica historia de la ciudad. Haremos una pausa para almorzar en uno de los acogedores restaurantes locales de Zúrich, donde podrás probar la gastronomía suiza.",
    imageUrl: "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png",
    rating: 4.8,
    reviewCount: 8934,
    includesEntry: false
  }, {
    id: "lindt-chocolate",
    title: "Lindt Home of Chocolate",
    duration: "2 horas",
    description: "Después de comer, nos dirigiremos a la famosa fábrica de chocolate Lindt. Aquí, tendrás la oportunidad de aprender sobre el proceso de fabricación del chocolate y disfrutar de degustaciones deliciosas. Verás la impresionante fuente de chocolate, la más grande del mundo, y conocerás la historia de esta icónica marca suiza a través de exhibiciones interactivas. También dispondrás de tiempo libre para comprar chocolates en la tienda oficial.",
    imageUrl: "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",
    rating: 4.6,
    reviewCount: 3864,
    includesEntry: true
  }, {
    id: "zurich-return",
    title: "Regreso a Zúrich",
    duration: "60 minutos",
    description: "Para finalizar el día, te llevaremos de regreso a tu hotel en Zúrich, asegurándonos de que hayas disfrutado de una jornada llena de maravillosos recuerdos y experiencias. Durante el trayecto, tu guía estará disponible para resolver cualquier duda o brindarte recomendaciones adicionales para el resto de tu estancia en Suiza.",
    imageUrl: "/lovable-uploads/86b75341-41fc-4085-8bc6-383fb6a3305b.png",
    includesEntry: false
  }]
};

const alpesDetails = {
  id: "alpes",
  title: "Tour de los Alpes Suizos",
  price: 220,
  duration: "1 día completo (8 horas)",
  rating: 4.8,
  reviewsCount: 22,
  type: "grupal",
  maxPeople: 7,
  description: "Descubre los majestuosos Alpes suizos con un recorrido por paisajes impresionantes y los rincones más emblemáticos de la región, incluyendo el Lago Lungern, las Cataratas de Giessbach, Grindelwald y Lauterbrunnen.",
  detailedDescription: `
    <div class="space-y-6">
      <div>
        <h3 class="text-xl font-bold mb-3">Descripción General</h3>
        <p class="mb-4">Te acompañamos a hacer realidad tu sueño de explorar los Alpes suizos. Durante el tour, tendrás la oportunidad de descubrir algunos de los destinos más espectaculares de la región. Visitaremos el Lago Lungern, famoso por sus aguas turquesas y cristalinas, rodeado de frondosos bosques y majestuosas montañas, ideal para tomar fotografías y disfrutar de la naturaleza.</p>
        
        <p class="mb-4">Luego, realizaremos una breve caminata hasta las Cataratas de Giessbach, donde podrás admirar las impresionantes vistas al lago y al histórico Hotel Giessbach. Continuaremos hacia Grindelwald, un pintoresco pueblo alpino situado en la región de Jungfrau, conocido por su paisaje montañoso y su proximidad a la cara norte del Eiger, donde podrás disfrutar de vistas panorámicas en teleférico, hacer compras o relajarte en un entorno único.</p>
        
        <p>Finalmente, llegaremos a Lauterbrunnen, un valle espectacular con 72 cascadas, acantilados y praderas exuberantes, ideal para un paseo relajante y para apreciar la belleza natural del lugar. Estos destinos han sido cuidadosamente seleccionados para ofrecerte lo mejor de Suiza, y, si lo deseas, podemos personalizar el itinerario añadiendo o eliminando paradas según tus intereses.</p>
      </div>
      
      <div>
        <h3 class="text-xl font-bold mb-3">Experiencia Premium</h3>
        <p>Nuestros tours se realizan en vehículos tipo Van con capacidad para un máximo de 7 personas, lo que nos permite acceder a lugares inalcanzables en autobús. Además, hablamos inglés, español y alemán, asegurando una comunicación fluida durante todo el recorrido. Mantenemos una comunicación constante desde el momento de tu reserva para resolver cualquier inquietud y ajustar el itinerario a tus necesidades.</p>
      </div>
      
      <div>
        <h3 class="text-xl font-bold mb-3">Nuestro compromiso</h3>
        <p>Nos caracterizamos por proporcionar una experiencia de viaje auténtica, cómoda y enriquecedora. No solo te mostraremos los puntos turísticos, sino que te sumergiremos en la cultura suiza, compartiendo anécdotas y secretos locales que no encontrarás en las guías tradicionales.</p>
      </div>
    </div>
  `,
  features: ["Visita al Lago Lungern", "Recorrido por las Cataratas de Giessbach", "Visita al pueblo alpino de Grindelwald", "Exploración del valle de Lauterbrunnen", "Guía en español, inglés y alemán", "Transporte privado", "Grupos reducidos (máx. 7 personas)", "Conexión WiFi a bordo", "Vehículo con aire acondicionado", "Guía conductor con atención personalizada", "Recogida en el hotel", "Entrada a Giessbach Falls incluida", "Agua mineral incluida", "Seguro de viaje"],
  images: alpesPhotos,
  availableDates: [],
  plans: [{
    id: "alpes-group",
    name: "Tour de los Alpes (Grupo)",
    regularPrice: 250,
    discountPrice: 220,
    description: "Tour en grupo reducido con guía experto, visitas a todos los puntos destacados y entrada a Giessbach Falls incluida. Máximo 7 personas.",
    type: "grupal",
    maxPeople: 7,
    isPromoted: true
  }, {
    id: "alpes-private",
    name: "Tour de los Alpes (Privado)",
    regularPrice: 1100,
    discountPrice: 950,
    description: "Tour privado exclusivo para tu grupo con recorrido personalizable y atención completamente dedicada. Ideal para familias o grupos de amigos.",
    type: "privado",
    maxPeople: 7
  }, {
    id: "alpes-photo",
    name: "Tour de los Alpes con Sesión Fotográfica",
    regularPrice: 1400,
    discountPrice: 1250,
    description: "Tour privado que incluye sesión fotográfica profesional para capturar tus momentos más especiales en los Alpes. 50 fotos editadas incluidas.",
    type: "privado-foto",
    maxPeople: 7
  }],
  itineraryStops: [{
    id: "zurich-start",
    title: "Zurich - Inicio del recorrido",
    duration: "2 horas",
    description: "Tras la recogida de todos los clientes, iniciamos el día en Zurich y nos dirigimos hacia el Lago Lungern. Se realizará una breve parada de 15 minutos en Owi Land, una estación de servicio con impresionantes vistas, ideal para un descanso o para comprar algo rápido.",
    imageUrl: "/lovable-uploads/86b75341-41fc-4085-8bc6-383fb6a3305b.png",
    includesEntry: false
  }, {
    id: "lungern",
    title: "Lago Lungern",
    duration: "15 minutos",
    description: "Comenzamos el tour en el Lago Lungern, conocido por sus aguas turquesas y su entorno natural. Disfrutaremos de sus paisajes y tendremos tiempo para tomar fotografías de este hermoso lugar rodeado de montañas.",
    imageUrl: "/lovable-uploads/0f347d2c-3948-4c40-9748-45af38e83013.png",
    rating: 4.7,
    reviewCount: 3423,
    includesEntry: false
  }, {
    id: "giessbach",
    title: "Cataratas de Giessbach",
    duration: "1 hora",
    description: "Realizaremos una caminata corta hasta las Cataratas de Giessbach para disfrutar de vistas espectaculares al lago y al histórico Hotel Giessbach. Las cascadas son una maravilla natural que desciende en varios niveles desde las montañas hasta el lago.",
    imageUrl: "/lovable-uploads/9014f779-bd66-4f5a-b681-3b5351876e41.png",
    rating: 4.6,
    reviewCount: 2856,
    includesEntry: true
  }, {
    id: "grindelwald",
    title: "Grindelwald",
    duration: "2 horas",
    description: "Llegada a Grindelwald, donde podrás tomar un teleférico para disfrutar de vistas panorámicas (entrada al teleférico no incluida) o explorar el encantador pueblo, hacer compras y degustar la oferta gastronómica local. Este pintoresco pueblo alpino situado en la región de Jungfrau es conocido por su paisaje montañoso y su proximidad a la cara norte del Eiger.",
    imageUrl: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
    rating: 4.9,
    reviewCount: 5423,
    includesEntry: false
  }, {
    id: "lauterbrunnen",
    title: "Lauterbrunnen",
    duration: "30 minutos",
    description: "Visita al pintoresco pueblo de Lauterbrunnen, famoso por sus 72 cascadas y paisajes alpinos. El tiempo de parada puede variar según la época del año. Este valle espectacular con acantilados y praderas exuberantes es ideal para un paseo relajante y para apreciar la belleza natural del lugar.",
    imageUrl: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
    rating: 4.9,
    reviewCount: 6104,
    includesEntry: false
  }, {
    id: "zurich-return",
    title: "Regreso a Zúrich",
    duration: "2 horas",
    description: "Tras un día lleno de emociones, regresamos a Zurich y devolvemos a los clientes en su alojamiento. Durante el trayecto, podrás relajarte y disfrutar de los últimos paisajes mientras compartimos más información sobre Suiza.",
    imageUrl: "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png",
    includesEntry: false
  }]
};

const appenzellDetails = {
  id: "appenzell",
  title: "Tour de Appenzell",
  price: 180,
  duration: "1 día completo (8 horas)",
  rating: 4.7,
  reviewsCount: 16,
  type: "grupal",
  maxPeople: 7,
  description: "Disfruta de un día completo de aventura, cultura y gastronomía en la auténtica región suiza de Appenzell, uno de los destinos más pintorescos de Suiza.",
  detailedDescription: `
    <div class="space-y-6">
      <div>
        <h3 class="text-xl font-bold mb-3">Descripción General</h3>
        <p class="mb-4">¿Estás listo para una escapada inolvidable en la auténtica región suiza de Appenzell? Te invitamos a vivir un día completo de aventura, cultura y gastronomía en uno de los destinos más pintorescos de Suiza.</p>
        
        <p class="mb-4">Iniciaremos nuestro recorrido desde tu alojamiento en Zúrich, viajando cómodamente hacia el primer destino: Kronberg Schlitteln. Allí vivirás la emoción del tradicional tobogán alpino, con vistas panorámicas únicas que quedarán grabadas en tu memoria. (Durante épocas del año en que el tobogán esté cerrado, visitaremos las imponentes Cataratas del Rin).</p>
        
        <p class="mb-4">Continuaremos hacia el pueblo que da nombre a la región, Appenzell. Sus calles adoquinadas, arquitectura tradicional y encantadoras tiendas te enamorarán a primera vista. Disfruta de tiempo libre para pasear y explorar sus rincones más pintorescos.</p>
        
        <p class="mb-4">Más tarde, conoceremos la famosa fábrica cervecera artesanal Brauerei Locher AG, donde descubrirás el proceso de elaboración de sus deliciosas cervezas locales y tendrás la oportunidad de probar algunas de sus variedades. Seguidamente, disfrutaremos de un descanso en un acogedor restaurante local para saborear la auténtica gastronomía suiza, incluida su popular Fondue (comida no incluida en el precio).</p>
        
        <p>Para cerrar con broche de oro, visitaremos el Chocolarium – die Glücksfabrik von Munz und Minor. Adéntrate en el dulce universo del chocolate suizo, aprende sobre su fabricación y déjate tentar por las irresistibles muestras que este museo ofrece. (En días en que el museo del chocolate esté cerrado, visitaremos alternativamente el Museo del Queso.)</p>
      </div>
      
      <div>
        <h3 class="text-xl font-bold mb-3">Nuestro compromiso</h3>
        <p>Nuestro equipo multilingüe (español, inglés y alemán) garantiza una experiencia personalizada y enriquecedora durante todo el recorrido. Nos caracterizamos por proporcionar una experiencia de viaje auténtica, cómoda y enriquecedora, sumergiéndote en la cultura suiza y compartiendo anécdotas y secretos locales que no encontrarás en las guías tradicionales.</p>
      </div>
    </div>
  `,
  features: ["Transporte cómodo desde Zúrich", "Tobogán alpino Kronberg (1 bajada incluida)", "Visita al pueblo de Appenzell", "Visita a Brauerei Locher AG con degustación", "Museo del Chocolate o Museo del Queso", "Guía multilingüe (español, inglés y alemán)", "Grupos reducidos (máx. 7 personas)", "Conexión WiFi a bordo", "Vehículo con aire acondicionado", "Recogida en hotel", "Entradas incluidas", "Agua mineral incluida", "Seguro de viaje"],
  images: appenzellPhotos,
  availableDates: [],
  plans: [{
    id: "appenzell-group",
    name: "Tour de Appenzell (Grupo)",
    regularPrice: 205,
    discountPrice: 180,
    description: "Tour en grupo reducido con guía experto, visitas a todos los puntos destacados y entradas incluidas. Máximo 7 personas.",
    type: "grupal",
    maxPeople: 7,
    isPromoted: true
  }, {
    id: "appenzell-private",
    name: "Tour de Appenzell (Privado)",
    regularPrice: 850,
    discountPrice: 750,
    description: "Tour privado exclusivo para tu grupo con recorrido personalizable y atención completamente dedicada. Ideal para familias o grupos de amigos.",
    type: "privado",
    maxPeople: 7
  }, {
    id: "appenzell-photo",
    name: "Tour de Appenzell con Sesión Fotográfica",
    regularPrice: 1200,
    discountPrice: 1050,
    description: "Tour privado que incluye sesión fotográfica profesional para capturar tus momentos más especiales en Appenzell. 50 fotos editadas incluidas.",
    type: "privado-foto",
    maxPeople: 7
  }],
  itineraryStops: [{
    id: "zurich-start",
    title: "Zúrich - Inicio del recorrido",
    duration: "45 minutos",
    description: "Tras la recogida de todos los clientes en sus alojamientos en Zúrich, iniciamos nuestro viaje hacia la región de Appenzell.",
    imageUrl: "/lovable-uploads/86b75341-41fc-4085-8bc6-383fb6a3305b.png",
    includesEntry: false
  }, {
    id: "kronberg-schlitteln",
    title: "Kronberg Schlitteln",
    duration: "1 hora",
    description: "Disfruta de una emocionante bajada por el popular tobogán alpino con vistas panorámicas espectaculares o relájate paseando por el entorno natural. Durante épocas del año en que el tobogán esté cerrado, visitaremos las imponentes Cataratas del Rin como alternativa.",
    imageUrl: "https://images.unsplash.com/photo-1458668383970-8ddd3927deed?q=80&w=1170",
    rating: 4.8,
    reviewCount: 2345,
    includesEntry: true
  }, {
    id: "appenzell-village",
    title: "Pueblo de Appenzell",
    duration: "30 minutos",
    description: "Pasea tranquilamente por este pintoresco pueblo alpino con calles coloridas y hermosas vistas a las montañas. Disfruta de sus edificios decorados con pinturas tradicionales y el encanto de sus plazas.",
    imageUrl: "https://images.unsplash.com/photo-1526108761990-ac17a0418da9?q=80&w=1173",
    rating: 4.9,
    reviewCount: 3421,
    includesEntry: false
  }, {
    id: "brauerei-locher",
    title: "Brauerei Locher AG",
    duration: "2 horas",
    description: "Degusta las mejores cervezas artesanales locales y descubre los secretos de su producción. Disfruta también de tiempo para compras de productos típicos. Luego, tiempo para comer en restaurante local (comida no incluida en el precio).",
    imageUrl: "https://images.unsplash.com/photo-1595152452853-7d5c13d64a8d?q=80&w=1160",
    rating: 4.6,
    reviewCount: 1876,
    includesEntry: true
  }, {
    id: "chocolarium",
    title: "Chocolarium – die Glücksfabrik von Munz und Minor",
    duration: "1 hora",
    description: "Explora la fábrica y museo del chocolate, disfrutando de una experiencia interactiva con muestras irresistibles incluidas. En días en que el museo del chocolate esté cerrado, visitaremos alternativamente el Museo del Queso.",
    imageUrl: "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",
    rating: 4.7,
    reviewCount: 2145,
    includesEntry: true
  }, {
    id: "zurich-return",
    title: "Regreso a Zúrich",
    duration: "1 hora",
    description: "Retornaremos cómodamente a tu hotel en Zúrich después de un día lleno de descubrimientos y sensaciones auténticas.",
    imageUrl: "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png",
    includesEntry: false
  }]
};

const tripAdvisorReviews = [{
  id: "1",
  user_name: "Danielpaula G",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e2/0f/default-avatar-2020-16.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "Esteban es un excelente guía. Muy amable y muy culto. Nos contó muchas cosas interesantes a lo largo de todo el recorrido. Este fue uno de nuestros mejores tours en Europa.",
  date: "febrero 2024",
  tour_id: "zurich",
  helpful_count: 0
}, {
  id: "2",
  user_name: "ValenciaMaría",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/9c/d9/b9/capture.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "Fantástico día en Suiza gracias a este maravilloso tour. Boris, nuestro guía, fue espectacular. Nos explicó todo de forma interesante y divertida. Las cataratas del Rin son impresionantes, la visita a la fábrica Lindt fue increíble, con oportunidad de probar los chocolates. Zurich es una ciudad hermosa, tranquila y limpia. Absolutamente recomendable.",
  date: "enero 2024",
  tour_id: "zurich",
  helpful_count: 0
}, {
  id: "3",
  user_name: "Espana_Dav",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e1/8f/default-avatar-2020-15.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "Un paseo por Lucerna precioso , nuestro guía nos contó la historia del puente, del león tallado en la piedra y nos dio tiempo para ver algunas cosas más. Luego fuimos a la montaña de Pilatus, lo mejor: las vistas, el clima nos acompañó, pudimos tener unas vistas increíbles. Lo más impresionante el funicular más pronunciado del mundo. ¡Todo una pasada!",
  date: "enero 2024",
  tour_id: "zurich",
  helpful_count: 0
}, {
  id: "4",
  user_name: "lualsusp",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/17/37/2d/caption.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "Hicimos el tour a Lucerna y Monte Pilatus. Muy recomendable. El guía (Esteban) muy atento y con mucho conocimiento de los lugares que visitamos. La excursión muy bien organizada y las vistas espectaculares.",
  date: "diciembre 2023",
  tour_id: "zurich",
  helpful_count: 0
}, {
  id: "5",
  user_name: "Terear",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/df/fd/default-avatar-2020-14.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "Gran experiencia. Boris fue nuestro guía. Llegó puntualmente al punto de encuentro y durante todo el viaje nos fue explicando los paisajes que fuimos viendo en cada lugar, pero también la cultura Suiza, las costumbres, la organización social, el sistema político y como fue evolucionando el país. De 10 todo. El viaje es en grupo reducido en un vehículo cómodo, limpio y muy confortable. El tour por Lucerna y el viaje al monte Pilatus fue maravilloso.",
  date: "noviembre 2023",
  tour_id: "zurich",
  helpful_count: 0
}];

const alpesReviews: Review[] = [{
  id: "alp1",
  user_name: "Carmen_LR",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/9c/d9/b9/capture.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "Tour espectacular por los Alpes. Nuestro guía Boris conoce perfectamente la zona y nos enseñó lugares increíbles. El lago Lungern tiene un color turquesa impresionante y Lauterbrunnen es simplemente mágico con todas sus cascadas. Totalmente recomendable.",
  date: "marzo 2024",
  tour_id: "alpes",
  helpful_count: 3
}, {
  id: "alp2",
  user_name: "Miguel_A_M",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e2/0f/default-avatar-2020-16.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "Una experiencia inolvidable. Grindelwald es impresionante y tuvimos la suerte de tener un día despejado con vistas perfectas a las montañas. El guía nos dio tiempo suficiente en cada parada y fue muy amable. El vehículo muy cómodo y limpio. Vale cada franco que pagamos.",
  date: "febrero 2024",
  tour_id: "alpes",
  helpful_count: 1
}, {
  id: "alp3",
  user_name: "Laura_BCN",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/df/fd/default-avatar-2020-14.jpg?w=100&h=100&s=1",
  rating: 4,
  comment: "Muy buen tour para conocer los Alpes suizos en un día. Las cataratas de Giessbach son preciosas y menos turísticas que otros lugares. Me hubiera gustado más tiempo en Lauterbrunnen, pero entiendo que hay que repartir el tiempo. El guía muy profesional y atento.",
  date: "enero 2024",
  tour_id: "alpes",
  helpful_count: 0
}];

const appenzellReviews: Review[] = [{
  id: "app1",
  user_name: "MariaJose_84",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/9c/d9/b9/capture.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "¡Experiencia maravillosa! El tobogán de Kronberg fue muy divertido y la visita a la cervecería Locher fue lo mejor. Nuestro guía conocía perfectamente la región y nos contó muchas historias interesantes. El chocolate del Chocolarium estaba delicioso. Totalmente recomendable.",
  date: "abril 2024",
  tour_id: "appenzell",
  helpful_count: 2
}, {
  id: "app2",
  user_name: "Carlos_Madrid",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e2/0f/default-avatar-2020-16.jpg?w=100&h=100&s=1",
  rating: 4,
  comment: "Un tour muy completo para conocer esta región menos turística de Suiza. El pueblo de Appenzell es precioso con sus casas pintadas. La degustación de cerveza fue interesante aunque corta. El guía muy amable y profesional.",
  date: "marzo 2024",
  tour_id: "appenzell",
  helpful_count: 1
}, {
  id: "app3",
  user_name: "Viajera_Argentina",
  avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/df/fd/default-avatar-2020-14.jpg?w=100&h=100&s=1",
  rating: 5,
  comment: "Nos encantó este tour, especialmente la visita al Chocolarium. Es una excelente alternativa para conocer otra faceta de Suiza fuera de los circuitos más masivos. El paisaje es precioso y las actividades muy variadas. La van muy cómoda y limpia.",
  date: "febrero 2024",
  tour_id: "appenzell",
  helpful_count: 0
}];

const toursMap = {
  "zurich": zurichDetails,
  "485042ff-9395-45ba-bae3-8f0926312733": zurichDetails,
  "alpes": alpesDetails,
  "appenzell": appenzellDetails
};

interface TourDetailProps {
  tourId?: string;
}

const TourDetail: React.FC<TourDetailProps> = ({ tourId }) => {
  const params = useParams();
  const currentTourId = tourId || params.tourId;
  const location = useLocation();
  const [tour, setTour] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState<Date | undefined>();
  const [people, setPeople] = useState(1);
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("descripcion");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<TourPlan | null>(null);
  console.log("TourDetail renderizado con tourId:", currentTourId);
  console.log("Current path:", location.pathname);
  useEffect(() => {
    const fetchTourData = async () => {
      setLoading(true);
      console.log("Iniciando fetchTourData, buscando tour con ID:", currentTourId);
      
      if (location.pathname === '/tours/zurich') {
        console.log("Usando datos hardcodeados para Tour de Zürich");
        setTour(zurichDetails);
        setReviews(tripAdvisorReviews.filter(review => review.tour_id === "zurich"));
        setLoading(false);
        return;
      }
      
      if (location.pathname === '/tours/alpes') {
        console.log("Usando datos hardcodeados para Tour de los Alpes");
        setTour(alpesDetails);
        setReviews(alpesReviews);
        setLoading(false);
        return;
      }
      
      if (location.pathname === '/tours/appenzell') {
        console.log("Usando datos hardcodeados para Tour de Appenzell");
        setTour(appenzellDetails);
        setReviews(appenzellReviews);
        setLoading(false);
        return;
      }
      
      const hardcodedTour = currentTourId ? toursMap[currentTourId as keyof typeof toursMap] : undefined;
      console.log("¿Encontró tour hardcoded?:", !!hardcodedTour);
      if (hardcodedTour) {
        console.log("Usando tour hardcoded:", hardcodedTour.title);
        setTour(hardcodedTour);
        setReviews(tripAdvisorReviews.filter(review => review.tour_id === "zurich"));
      }
      try {
        if (currentTourId) {
          console.log("Consultando Supabase para tour:", currentTourId);
          const {
            data,
            error
          } = await supabase.from('tours').select('*').eq('id', currentTourId).maybeSingle();
          if (error) {
            console.error("Error fetchando tour desde Supabase:", error);
          } else if (data) {
            console.log("Datos recibidos de Supabase:", data);
            const dates = data.available_dates ? data.available_dates.map((dateStr: string) => new Date(dateStr)) : [];
            setAvailableDates(dates);
            setTour(prev => {
              console.log("Actualizando tour con datos de Supabase, previo:", prev?.title);
              return {
                ...(prev || {}),
                ...data,
                images: prev && prev.images && prev.images.length > 0 ? prev.images : [data.image_url],
                availableDates: dates,
                rating: data.rating || 0,
                reviewsCount: data.reviews_count || 0
              };
            });
            const {
              data: reviewsData,
              error: reviewsError
            } = await supabase.from('reviews').select('*').eq('tour_id', currentTourId);
            if (reviewsError) {
              console.error("Error fetchando reviews:", reviewsError);
            } else if (reviewsData && reviewsData.length > 0) {
              console.log("Reviews de Supabase:", reviewsData.length);
              const formattedReviews = reviewsData.map((review: SupabaseReview) => ({
                id: review.id,
                user_name: review.user_name || "Usuario anónimo",
                avatar_url: review.avatar_url,
                rating: review.rating,
                comment: review.comment,
                date: new Date(review.created_at).toLocaleDateString('es-ES', {
                  month: 'long',
                  year: 'numeric'
                }),
                tour_id: review.tour_id,
                helpful_count: review.helpful_count || 0,
                images: review.images || []
              }));
              if (!hardcodedTour) {
                setReviews(formattedReviews);
              }
            }
          } else if (!hardcodedTour) {
            console.log("No se encontró el tour en Supabase ni hardcoded");
            setTour({
              id: "",
              title: "Tour no encontrado",
              price: 0,
              duration: "N/A",
              rating: 0,
              reviewsCount: 0,
              type: "N/A",
              maxPeople: 0,
              description: "Lo sentimos, el tour que buscas no está disponible actualmente.",
              detailedDescription: "",
              features: [],
              images: [],
              availableDates: []
            });
          }
        }
      } catch (error) {
        console.error("Error en la carga de datos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTourData();
  }, [currentTourId, location.pathname]);
  useEffect(() => {
    if (tour) {
      console.log("Tour actualizado:", tour.title);
      console.log("Imágenes del tour:", tour.images?.length || 0);
      console.log("Planes disponibles:", tour.plans?.length || 0);
    }
  }, [tour]);
  const handleVoteHelpful = (reviewId: string) => {
    setReviews(prevReviews => prevReviews.map(review => review.id === reviewId ? {
      ...review,
      helpful_count: (review.helpful_count || 0) + 1
    } : review));
    toast({
      title: "¡Gracias por tu voto!",
      description: "Has marcado esta reseña como útil",
      duration: 3000
    });
  };
  const renderStarRating = (rating: number) => {
    return <div className="flex items-center">
        {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />)}
      </div>;
  };
  if (loading) {
    return <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </main>
        <Footer />
      </div>;
  }
  if (!tour) {
    return <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center p-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Tour no encontrado</h1>
            <p className="text-gray-600 mb-8">Lo sentimos, no pudimos encontrar el tour que buscas.</p>
            <Link to="/tours" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors">
              Ver todos los tours
            </Link>
          </div>
        </main>
        <Footer />
      </div>;
  }
  const displayRating = tour.rating || 0;
  const displayReviewsCount = tour.reviewsCount || 0;
  return <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{tour.title} | Descubre Suiza</title>
        <meta name="description" content={tour.description} />
        <meta name="keywords" content="tour Zúrich, cascadas del Rin, chocolate Lindt, Suiza, tour privado, guía español, tour grupal" />
        <meta property="og:title" content={`${tour.title} | Descubre Suiza`} />
        <meta property="og:description" content={tour.description} />
        <meta property="og:image" content={tour.images?.[0] || ""} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`https://descubresuiza.com/tour/${currentTourId}`} />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-16 py-[20px]">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex text-sm">
            <Link to="/" className="text-gray-500 hover:text-red-600">Inicio</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link to="/tours" className="text-gray-500 hover:text-red-600">Tours</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Zúrich</span>
          </nav>
        </div>
        
        <section className="container mx-auto px-4 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{tour.title}</h1>
              
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {renderStarRating(displayRating)}
                <span className="font-medium">{displayRating.toFixed(1)}</span>
                <span className="text-gray-500">({displayReviewsCount} opiniones)</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge variant="outline" className="flex items-center gap-1 py-1 font-normal">
                  <MapPin className="h-3.5 w-3.5" /> Zúrich, Suiza
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1 py-1 font-normal">
                  <Clock className="h-3.5 w-3.5" /> {tour.duration}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1 py-1 font-normal">
                  <Users className="h-3.5 w-3.5" /> Máx. {tour.maxPeople} personas
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1 py-1 font-normal">
                  <Tag className="h-3.5 w-3.5" /> Tour {tour.type}
                </Badge>
              </div>
              
              <div className="mb-8">
                <TourImages images={tour.images || []} title={tour.title} />
              </div>
              
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
                <TabsList className="grid grid-cols-3 mb-4">
                  <TabsTrigger value="descripcion">Descripción</TabsTrigger>
                  <TabsTrigger value="itinerario">Itinerario</TabsTrigger>
                  <TabsTrigger value="opiniones">Opiniones ({reviews.length})</TabsTrigger>
                </TabsList>
                
                <TabsContent value="descripcion" className="mt-0">
                  <div className="prose max-w-none">
                    <p className="text-gray-700 mb-4 text-lg">{tour.description}</p>
                    
                    <div className="my-6">
                      <div dangerouslySetInnerHTML={{
                      __html: tour.detailedDescription
                    }} />
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que incluye este tour</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {tour.features && tour.features.map((feature: string, index: number) => <div key={index} className="flex items-start">
                          <Check className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                          <span>{feature}</span>
                        </div>)}
                    </div>

                    <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 mt-8">
                      <h3 className="text-lg font-semibold mb-4">Servicios incluidos:</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          <Wifi className="h-5 w-5 text-red-600" />
                          <span>Conexión Wi-Fi a bordo</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Wind className="h-5 w-5 text-red-600" />
                          <span>Vehículo con aire acondicionado</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-red-600" />
                          <span>Guía conductor y atención personalizada</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Car className="h-5 w-5 text-red-600" />
                          <span>Recogida en el hotel</span>
                        </div>
                      </div>

                      <Separator className="my-4" />

                      <h3 className="text-lg font-semibold mb-4">No incluido:</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          <Info className="h-5 w-5 text-gray-400" />
                          <span>Almuerzo</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Info className="h-5 w-5 text-gray-400" />
                          <span>Propina</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <TourPricing plans={tour.plans || [{
                  id: "zurich-group",
                  name: "Tour de Zúrich (Grupo)",
                  regularPrice: 195,
                  discountPrice: 170,
                  description: "Tour en grupo reducido con guía experto, visitas a todos los puntos destacados y entradas incluidas.",
                  type: "grupal",
                  maxPeople: 7,
                  isPromoted: true
                }]} tourId={tour.id} tourTitle={tour.title} />
                </TabsContent>
                
                <TabsContent value="itinerario" className="mt-0">
                  {tour.itineraryStops ? <TourItinerary stops={tour.itineraryStops} /> : <div className="text-center py-8">
                      <Info className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                      <p className="text-gray-500">No hay información detallada del itinerario disponible.</p>
                    </div>}
                </TabsContent>
                
                <TabsContent value="opiniones" className="mt-0">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center">
                          <div className="text-3xl font-bold mr-2">{displayRating.toFixed(1)}</div>
                          {renderStarRating(displayRating)}
                        </div>
                        <p className="text-sm text-gray-500">{displayReviewsCount} opiniones</p>
                      </div>
                      
                      <Button variant="outline" className="hover:bg-red-50 text-red-600 border-red-200">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Escribir opinión
                      </Button>
                    </div>
                    
                    <Separator className="my-6" />
                    
                    {reviews.map(review => <div key={review.id} className="pb-6 border-b border-gray-200 last:border-b-0">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            {review.avatar_url ? <img src={review.avatar_url} alt={review.user_name} className="w-10 h-10 rounded-full object-cover" /> : <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                                {review.user_name.charAt(0).toUpperCase()}
                              </div>}
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-medium">{review.user_name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              {renderStarRating(review.rating)}
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                            <p className="mt-2">{review.comment}</p>
                            
                            {review.images && review.images.length > 0 && <div className="flex gap-2 mt-3">
                                {review.images.map((image, i) => <img key={i} src={image} alt={`Imagen compartida por ${review.user_name}`} className="w-16 h-16 object-cover rounded-md cursor-pointer" />)}
                              </div>}
                            
                            <div className="mt-3 flex items-center">
                              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-red-600 flex items-center text-xs" onClick={() => handleVoteHelpful(review.id)}>
                                <ThumbsUp className="h-3.5 w-3.5 mr-1" />
                                Útil ({review.helpful_count || 0})
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>)}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-xl font-bold mb-4">Reserva este tour</h2>
                    
                    <div className="space-y-4 mb-6">
                      {selectedPlan ? <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="flex justify-between items-center">
                            <div>
                              <h3 className="font-medium">{selectedPlan.name}</h3>
                              <p className="text-sm text-gray-500">CHF {selectedPlan.discountPrice.toFixed(2)} por persona</p>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedPlan(null)} className="text-xs">
                              Cambiar
                            </Button>
                          </div>
                        </div> : <div>
                          <p className="text-gray-500 text-sm mb-2">Escoge un plan para tu tour:</p>
                          <div className="space-y-2">
                            {tour.plans?.map(plan => <div key={plan.id} className="border border-gray-200 hover:border-red-300 p-3 rounded-md cursor-pointer transition-all" onClick={() => setSelectedPlan(plan)}>
                                <div className="font-medium">{plan.name}</div>
                                <div className="flex justify-between items-center">
                                  <div className="text-sm text-gray-500">Hasta {plan.maxPeople} personas</div>
                                  <div className="font-semibold text-red-600">CHF {plan.discountPrice}</div>
                                </div>
                              </div>)}
                          </div>
                        </div>}
                    </div>
                  </CardContent>
                  
                  <CardFooter className="flex-col gap-4">
                    {selectedPlan && <>
                        <div className="flex justify-between items-center w-full">
                          <span className="text-gray-500">Total</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold">CHF {selectedPlan.discountPrice.toFixed(2)}</div>
                            <div className="text-sm text-gray-500">por persona</div>
                          </div>
                        </div>
                        
                        <AddToCartButton tourId={tour.id} tourTitle={tour.title} plan={selectedPlan} />
                      </>}
                    
                    {!selectedPlan && <Button className="w-full" onClick={() => setActiveTab("descripcion")} disabled>
                        Selecciona un plan
                      </Button>}
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>;
};

export default TourDetail;
