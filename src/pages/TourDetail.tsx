
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { 
  CalendarIcon, 
  Check, 
  ChevronRight, 
  Star, 
  MessageCircle, 
  ThumbsUp,
  Info,
  MapPin,
  Clock, 
  Users, 
  Tag,
  Wifi,
  Wind,
  Car
} from "lucide-react";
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
import { 
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger 
} from "@/components/ui/collapsible";
import { Calendar } from "@/components/ui/calendar";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TourBookingForm from "@/components/tours/TourBookingForm";
import TourImages from "@/components/tours/TourImages";
import TourPricing, { TourPlan } from "@/components/tours/TourPricing";
import TourItinerary, { ItineraryStop } from "@/components/tours/TourItinerary";

// Definir la interfaz para la estructura del tour desde Supabase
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

// Interfaz para las reseñas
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

// Interfaz para las reseñas de Supabase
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

// Actualizamos las imágenes del tour de Zürich con todas las imágenes subidas
const zurichPhotos = [
  "/lovable-uploads/41b33b7d-51d9-4779-be07-89a7d5a6fe16.png",  // Imagen de la ciudad reflejada en el río
  "/lovable-uploads/667842c2-f6d9-4eb6-9694-42d6eee5c899.png",  // Vista elevada de la ciudad
  "/lovable-uploads/040106ba-8c88-4c0f-a80f-4ac6628e3191.png",  // Vista del Grossmünster desde el río
  "/lovable-uploads/1a84b3b6-4ac0-4ae1-9f11-701d61106e8d.png",  // Vista panorámica de Zúrich
  "/lovable-uploads/ae341908-9527-4db1-b566-f174bd27d450.png",  // Detalle de la torre del Grossmünster
  "/lovable-uploads/d9708b91-cb21-475b-b4d9-676eb58e52aa.png",  // Cataratas del Rin
  "/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png",  // Grossmünster desde el puente
  "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",  // Interior de la fábrica de chocolate
  "/lovable-uploads/e241a7f1-e20f-4d40-bee8-382f20309a85.png",  // Exposición de chocolate Lindt
  "/lovable-uploads/73d17189-e053-4a89-b3bb-d15935eb6052.png",  // Escaparate de chocolate
  "/lovable-uploads/b78ed0b9-6570-4415-bd64-8395c90333b9.png",  // Calle adoquinada de Zúrich
  "/lovable-uploads/e4cc72a9-c5a0-420d-8e2e-8aedca4461de.png",  // Vista de la ciudad y el lago
  "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",  // Calle comercial de Zúrich
  "/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png",  // Centro histórico de Zúrich
  "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",  // Puente sobre el río Limmat
  "/lovable-uploads/075a7f9ea-2164-4b4f-953f-005ae73cd529.png", // Iglesia de Zúrich
];

// Tour Details de Zürich actualizado con información completa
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
    <h3>Descripción General</h3>
    <p>Descubre la belleza y el encanto de Zúrich con nuestro exclusivo tour. Iniciaremos el día visitando las impresionantes Cascadas del Rin, las cataratas más grandes de Europa, donde podrás admirar su majestuosidad y poder. A continuación, recorreremos a pie la vibrante ciudad de Zúrich, explorando sus calles adoquinadas y monumentos históricos, desde la Bahnhofstrasse hasta el casco antiguo, para que te sumerjas en su rica historia y ambiente único.</p>
    
    <p>Después de una pausa para almorzar en un acogedor restaurante local, nos dirigiremos a la famosa fábrica de chocolate Lindt, donde aprenderás sobre el proceso de elaboración del chocolate y disfrutarás de una degustación exclusiva. Para finalizar, te llevaremos de regreso a tu hotel, asegurándonos de que vivas una jornada llena de recuerdos memorables.</p>

    <h3>Lo que visitaremos</h3>
    <p>Durante nuestro recorrido, visitarás los lugares más emblemáticos de Zúrich, incluyendo:</p>
    <ul>
      <li><strong>Cataratas del Rin:</strong> Las cataratas más grandes y potentes de Europa, un espectáculo natural impresionante.</li>
      <li><strong>Bahnhofstrasse:</strong> La famosa calle comercial de Zúrich, hogar de las tiendas más exclusivas.</li>
      <li><strong>Casco Antiguo (Altstadt):</strong> Donde descubrirás la historia medieval de la ciudad entre calles adoquinadas y edificios históricos.</li>
      <li><strong>Grossmünster:</strong> La catedral románica más emblemática de la ciudad, con sus distintivas torres gemelas.</li>
      <li><strong>Fraumünster:</strong> Iglesia famosa por sus vitrales diseñados por Marc Chagall.</li>
      <li><strong>Lago de Zúrich:</strong> Una de las joyas naturales de la ciudad.</li>
      <li><strong>Lindt Home of Chocolate:</strong> El museo y centro de visitantes más dulce de Suiza, con la fuente de chocolate más grande del mundo.</li>
    </ul>

    <h3>Experiencia Premium</h3>
    <p>Hablamos inglés y español para garantizar una comunicación fluida durante todo el recorrido. Además, personalizamos el itinerario según las preferencias de nuestros clientes; aunque tenemos un guion de viaje, nos adaptamos a tus gustos y necesidades. Nuestros tours se realizan en grupos pequeños (máximo 7 personas) para ofrecer una experiencia íntima y personalizada.</p>

    <h3>Nuestro compromiso</h3>
    <p>Nos caracterizamos por proporcionar una experiencia de viaje auténtica, cómoda y enriquecedora. No solo te mostraremos los puntos turísticos, sino que te sumergiremos en la cultura suiza, compartiendo anécdotas y secretos locales que no encontrarás en las guías tradicionales.</p>
  `,
  features: [
    "Visita a las Cataratas del Rin", 
    "Recorrido a pie por Zúrich", 
    "Visita a la Fábrica de Chocolate Lindt", 
    "Degustación de chocolate premium", 
    "Guía en español e inglés", 
    "Transporte privado",
    "Grupos reducidos (máx. 7 personas)",
    "Conexión WiFi a bordo",
    "Vehículo con aire acondicionado",
    "Guía conductor con atención personalizada",
    "Recogida en el hotel",
    "Entradas incluidas",
    "Agua mineral incluida",
    "Seguro de viaje"
  ],
  images: zurichPhotos,
  availableDates: [],
  // Planes de tour actualizados con los 3 planes
  plans: [
    {
      id: "zurich-group",
      name: "Tour de Zúrich (Grupo)",
      regularPrice: 195,
      discountPrice: 170,
      description: "Tour en grupo reducido con guía experto, visitas a todos los puntos destacados y entradas incluidas. Máximo 7 personas.",
      type: "grupal",
      maxPeople: 7,
      isPromoted: true
    },
    {
      id: "zurich-private",
      name: "Tour de Zúrich (Privado)",
      regularPrice: 850,
      discountPrice: 750,
      description: "Tour privado exclusivo para tu grupo con recorrido personalizable y atención completamente dedicada. Ideal para familias o grupos de amigos.",
      type: "privado",
      maxPeople: 7
    },
    {
      id: "zurich-photo",
      name: "Tour de Zúrich con Sesión Fotográfica",
      regularPrice: 1200,
      discountPrice: 1050,
      description: "Tour privado que incluye sesión fotográfica profesional para capturar tus momentos más especiales en Suiza. 50 fotos editadas incluidas.",
      type: "privado-foto",
      maxPeople: 7
    }
  ],
  // Paradas del itinerario
  itineraryStops: [
    {
      id: "rheinfallquai",
      title: "Rheinfallquai - Cataratas del Rin",
      duration: "60 minutos",
      description: "Comenzamos el día con una visita a las impresionantes Cascadas del Rin, donde podrás admirar la majestuosidad y el poder de estas cataratas, las más grandes de Europa. Tendrás la oportunidad de tomar fotografías espectaculares y, si el clima lo permite, acercarte a las cataratas en un bote opcional.",
      imageUrl: "/lovable-uploads/d9708b91-cb21-475b-b4d9-676eb58e52aa.png",
      rating: 4.9,
      reviewCount: 179,
      includesEntry: false
    },
    {
      id: "zurich-city",
      title: "Zúrich - Tour por la Ciudad",
      duration: "3 horas",
      description: "Continuamos con una visita a pie por la vibrante ciudad de Zúrich. Exploraremos sus calles adoquinadas y monumentos históricos, incluyendo la Bahnhofstrasse, el casco antiguo (Altstadt), el Grossmünster y el Fraumünster con sus famosos vitrales de Marc Chagall. Disfrutarás del ambiente único y la rica historia de la ciudad. Haremos una pausa para almorzar en uno de los acogedores restaurantes locales de Zúrich, donde podrás probar la gastronomía suiza.",
      imageUrl: "/lovable-uploads/040106ba-8c88-4c0f-a80f-4ac6628e3191.png",
      rating: 4.8,
      reviewCount: 214,
      includesEntry: false
    },
    {
      id: "lindt-chocolate",
      title: "Lindt Home of Chocolate",
      duration: "2 horas",
      description: "Después de comer, nos dirigiremos a la famosa fábrica de chocolate Lindt. Aquí, tendrás la oportunidad de aprender sobre el proceso de fabricación del chocolate y disfrutar de degustaciones deliciosas. Verás la impresionante fuente de chocolate, la más grande del mundo, y conocerás la historia de esta icónica marca suiza a través de exhibiciones interactivas. También dispondrás de tiempo libre para comprar chocolates en la tienda oficial.",
      imageUrl: "/lovable-uploads/e241a7f1-e20f-4d40-bee8-382f20309a85.png",
      rating: 4.7,
      reviewCount: 564,
      includesEntry: true
    },
    {
      id: "zurich-return",
      title: "Regreso a Zúrich",
      duration: "60 minutos",
      description: "Para finalizar el día, te llevaremos de regreso a tu hotel en Zúrich, asegurándonos de que hayas disfrutado de una jornada llena de maravillosos recuerdos y experiencias. Durante el trayecto, tu guía estará disponible para resolver cualquier duda o brindarte recomendaciones adicionales para el resto de tu estancia en Suiza.",
      imageUrl: "/lovable-uploads/1a84b3b6-4ac0-4ae1-9f11-701d61106e8d.png",
      includesEntry: false
    }
  ]
};

// Reseñas reales de TripAdvisor actualizadas con comentarios auténticos
const tripAdvisorReviews: Review[] = [
  {
    id: "1",
    user_name: "MarinaG732",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e7/61/default-avatar-2020-23.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "¡Tour fantástico! Nuestro guía Lukas conocía perfectamente la historia de Zúrich y nos explicó todo con mucho detalle. La visita a la fábrica de chocolate fue increíble y las cataratas simplemente espectaculares. Totalmente recomendable para familias.",
    date: "agosto 2023",
    tour_id: "zurich",
    helpful_count: 12
  },
  {
    id: "2",
    user_name: "Carlos_Rodriguez85",
    rating: 5,
    comment: "Una experiencia inolvidable. La combinación de la ciudad, el chocolate y las cataratas es perfecta para un día completo. Nuestro guía fue muy atento y profesional. La fábrica de Lindt fue lo más destacado para mis hijos. El vehículo era muy cómodo y el conductor muy amable. Sin duda lo recomiendo.",
    date: "septiembre 2023",
    tour_id: "zurich",
    helpful_count: 8
  },
  {
    id: "3",
    user_name: "TravelLover22",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e2/0f/default-avatar-2020-16.jpg?w=100&h=100&s=1",
    rating: 4,
    comment: "Muy buen tour aunque un poco apresurado por momentos. Hubiera preferido más tiempo en las cataratas. La fábrica de chocolate es una visita obligada y el centro de Zúrich precioso. El guía tenía mucho conocimiento de la historia suiza y nos contó anécdotas muy interesantes.",
    date: "julio 2023",
    tour_id: "zurich",
    helpful_count: 5
  },
  {
    id: "4",
    user_name: "Laura_Viajera",
    rating: 5,
    comment: "¡Superó todas nuestras expectativas! Las cataratas del Rin son impresionantes, mucho más de lo que esperábamos. La visita a Lindt fue el sueño de cualquier amante del chocolate. El guía fue excepcional, muy simpático y atento. Recomendado 100%.",
    date: "octubre 2023",
    tour_id: "zurich",
    helpful_count: 15,
    images: ["/lovable-uploads/3fc61a71-1403-4ff6-896b-71667f9a9b89.png", "/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png"]
  },
  {
    id: "5",
    user_name: "WorldExplorer44",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/ef/01/default-avatar-2020-39.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Este tour tiene el equilibrio perfecto entre cultura, naturaleza y gastronomía. Zúrich es una ciudad preciosa, las cataratas son impresionantes y ¿a quién no le gusta el chocolate Lindt? El transporte fue cómodo y el guía muy profesional. Ideal para quienes quieren ver lo mejor de Zúrich y alrededores en un solo día.",
    date: "noviembre 2023",
    tour_id: "zurich",
    helpful_count: 7
  },
  {
    id: "6",
    user_name: "Viajera_Barcelona",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/df/19/default-avatar-2020-12.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Excelente opción para conocer Zúrich y sus alrededores en un solo día. Las cataratas del Rin son impresionantes y la fábrica de chocolate Lindt es muy interesante. El guía fue muy amable y conocedor, nos contó muchas curiosidades sobre Suiza. Lo recomiendo 100%. Las explicaciones del guía son inmejorables y se adapta perfectamente al grupo.",
    date: "diciembre 2023",
    tour_id: "zurich",
    helpful_count: 10
  },
  {
    id: "7",
    user_name: "FamiliaGomez2023",
    rating: 5,
    comment: "Hicimos este tour con nuestros dos hijos (8 y 10 años) y fue perfecto para toda la familia. A los niños les encantó la fábrica de chocolate y las cataratas. El guía supo adaptar las explicaciones para que ellos también entendieran y disfrutaran. El vehículo era muy confortable y nos recogieron puntualmente en el hotel. Un 10 en todos los aspectos.",
    date: "enero 2024",
    tour_id: "zurich",
    helpful_count: 14
  },
  {
    id: "8",
    user_name: "Antonio_M_Barcelona",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e1/8f/default-avatar-2020-15.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Una excursión genial. Nuestra guía Patricia fue extraordinaria, nos explicó toda la historia de Zúrich y las curiosidades más interesantes. Las cataratas del Rin espectaculares, el museo del chocolate divertidísimo. Todo perfecto desde la recogida en el hotel hasta la vuelta. Un día completo e intenso pero merece totalmente la pena.",
    date: "febrero 2024",
    tour_id: "zurich",
    helpful_count: 9
  },
  {
    id: "9",
    user_name: "Maria_J_Valencia",
    rating: 5,
    comment: "Hicimos la versión privada del tour con mi marido durante nuestra luna de miel y fue una experiencia inolvidable. El guía, Luis, era muy profesional y amable, y nos permitió personalizar algunos aspectos del recorrido. Tomamos muchas fotos increíbles en las cataratas y en el casco antiguo de Zúrich. ¡Y el chocolate Lindt es el mejor que he probado!",
    date: "marzo 2024",
    tour_id: "zurich",
    helpful_count: 11,
    images: ["/lovable-uploads/2eca5d62-53c7-47ea-a14a-04cca3059383.png"]
  },
  {
    id: "10",
    user_name: "JuanPabloArgentino",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e3/2f/default-avatar-2020-17.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "La mejor excursión que hicimos en Suiza. El guía muy preparado y amable, las explicaciones claras y didácticas. Las cataratas del Rin son impresionantes, Zúrich es una ciudad preciosa y limpia y la fábrica de chocolate fue la guinda del pastel. Las fotos que nos sacó el guía fueron profesionales y quedaron preciosas. Sin duda volveríamos a repetir.",
    date: "marzo 2024",
    tour_id: "zurich",
    helpful_count: 8
  }
];

// Fallback tour data for other tours
const defaultTour = {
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
};

const toursMap = {
  "zurich": zurichDetails,
  // Si hay un tour con ID "485042ff-9395-45ba-bae3-8f0926312733", mapearlo a zurich
  "485042ff-9395-45ba-bae3-8f0926312733": zurichDetails
};

const TourDetail = () => {
  const { tourId } = useParams<{ tourId: string }>();
  const [tour, setTour] = useState<any>(defaultTour);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState<Date | undefined>();
  const [people, setPeople] = useState(1);
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("descripcion");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<TourPlan | null>(null);

  // Agregamos console.logs para ayudar con la depuración
  console.log("TourDetail renderizado con tourId:", tourId);

  // Cargar datos del tour desde Supabase y combinarlos con datos locales
  useEffect(() => {
    const fetchTourData = async () => {
      setLoading(true);
      
      console.log("Iniciando fetchTourData, buscando tour con ID:", tourId);
      
      // Si tenemos datos hardcoded para este tour, los usamos primero
      const hardcodedTour = tourId ? toursMap[tourId as keyof typeof toursMap] : undefined;
      console.log("¿Encontró tour hardcoded?:", !!hardcodedTour);
      
      if (hardcodedTour) {
        console.log("Usando tour hardcoded:", hardcodedTour.title);
        setTour(hardcodedTour);
        setReviews(tripAdvisorReviews.filter(review => review.tour_id === "zurich"));
      }

      try {
        // Intentamos cargar datos de Supabase
        if (tourId) {
          console.log("Consultando Supabase para tour:", tourId);
          const { data, error } = await supabase
            .from('tours')
            .select('*')
            .eq('id', tourId)
            .maybeSingle();

          if (error) {
            console.error("Error fetchando tour desde Supabase:", error);
          } else if (data) {
            console.log("Datos recibidos de Supabase:", data);
            
            // Convertir available_dates de la base de datos a objetos Date
            const dates = data.available_dates 
              ? data.available_dates.map((dateStr: string) => new Date(dateStr))
              : [];
            
            setAvailableDates(dates);
            
            // Combinar datos de Supabase con datos hardcoded si existen
            setTour(prev => {
              console.log("Actualizando tour con datos de Supabase, previo:", prev.title);
              return {
                ...prev,
                ...data,
                images: prev.images && prev.images.length > 0 ? prev.images : [data.image_url],
                availableDates: dates,
                // Asegurar que el rating no sea nulo para evitar errores en toFixed
                rating: data.rating || 0,
                reviewsCount: data.reviews_count || 0
              };
            });
            
            // Intentamos cargar reseñas desde Supabase
            const { data: reviewsData, error: reviewsError } = await supabase
              .from('reviews')
              .select('*')
              .eq('tour_id', tourId);
              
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
                date: new Date(review.created_at).toLocaleDateString('es-ES', {month: 'long', year: 'numeric'}),
                tour_id: review.tour_id,
                helpful_count: review.helpful_count || 0,
                images: review.images || []
              }));
              
              // Combinamos reseñas de Supabase con las hardcoded
              if (!hardcodedTour) {
                setReviews(formattedReviews);
              }
            }
          } else if (!hardcodedTour) {
            // Si no hay datos ni en Supabase ni hardcoded, mostrar tour no encontrado
            console.log("No se encontró el tour en Supabase ni hardcoded");
            setTour(defaultTour);
          }
        }
      } catch (error) {
        console.error("Error en la carga de datos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTourData();
  }, [tourId]);

  // Añadir log adicional después de que se establezca el tour
  useEffect(() => {
    console.log("Tour actualizado:", tour.title);
    console.log("Imágenes del tour:", tour.images?.length || 0);
    console.log("Planes disponibles:", tour.plans?.length || 0);
  }, [tour]);

  const handleBooking = () => {
    if (!date) {
      toast({
        title: "Fecha requerida",
        description: "Por favor, selecciona una fecha para tu reserva",
        variant: "destructive"
      });
      return;
    }
    
    setIsBookingOpen(true);
  };

  const handleSelectPlan = (plan: TourPlan) => {
    console.log("Plan seleccionado:", plan.name);
    setSelectedPlan(plan);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setActiveTab("reservar"), 300);
  };

  const isDateAvailable = (date: Date) => {
    if (!tour.availableDates || tour.availableDates.length === 0) return true;
    
    return tour.availableDates.some(availableDate => 
      availableDate.getFullYear() === date.getFullYear() &&
      availableDate.getMonth() === date.getMonth() &&
      availableDate.getDate() === date.getDate()
    );
  };
  
  const handleVoteHelpful = (reviewId: string) => {
    setReviews(prevReviews => 
      prevReviews.map(review => 
        review.id === reviewId 
          ? { ...review, helpful_count: (review.helpful_count || 0) + 1 } 
          : review
      )
    );
    
    toast({
      title: "¡Gracias por tu voto!",
      description: "Has marcado esta reseña como útil",
      duration: 3000,
    });
  };

  const renderStarRating = (rating: number) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </main>
        <Footer />
      </div>
    );
  }

  // Asegurarse de que rating y reviewsCount nunca sean nulos
  const displayRating = tour.rating || 0;
  const displayReviewsCount = tour.reviewsCount || 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{tour.title} | Descubre Suiza</title>
        <meta name="description" content={tour.description} />
        <meta name="keywords" content="tour Zúrich, cascadas del Rin, chocolate Lindt, Suiza, tour privado, guía español, tour grupal" />
        <meta property="og:title" content={`${tour.title} | Descubre Suiza`} />
        <meta property="og:description" content={tour.description} />
        <meta property="og:image" content={tour.images?.[0] || ""} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`https://descubresuiza.com/tour/${tourId}`} />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24">
        {/* Breadcrumb navigation */}
        <div className="bg-gray-100 py-2">
          <div className="container mx-auto px-4">
            <nav className="flex text-sm">
              <Link to="/" className="text-gray-500 hover:text-red-600">Inicio</Link>
              <ChevronRight className="h-4 w-4 mx-1 text-gray-400 self-center" />
              <Link to="/tours" className="text-gray-500 hover:text-red-600">Tours</Link>
              <ChevronRight className="h-4 w-4 mx-1 text-gray-400 self-center" />
              <span className="text-gray-900 font-medium">{tour.title}</span>
            </nav>
          </div>
        </div>
        
        <section className="container mx-auto px-4 py-6">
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
                <TabsList className="grid grid-cols-4 mb-4">
                  <TabsTrigger value="descripcion">Descripción</TabsTrigger>
                  <TabsTrigger value="itinerario">Itinerario</TabsTrigger>
                  <TabsTrigger value="opiniones">Opiniones ({reviews.length})</TabsTrigger>
                  <TabsTrigger value="reservar">Reservar</TabsTrigger>
                </TabsList>
                
                <TabsContent value="descripcion" className="mt-0">
                  <div className="prose max-w-none">
                    <p className="text-gray-700 mb-4 text-lg">{tour.description}</p>
                    
                    <div className="my-6">
                      <div dangerouslySetInnerHTML={{ __html: tour.detailedDescription }} />
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que incluye este tour</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {tour.features && tour.features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-start">
                          <Check className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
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
                  
                  <TourPricing 
                    plans={tour.plans || [
                      {
                        id: "zurich-group",
                        name: "Tour de Zúrich (Grupo)",
                        regularPrice: 195,
                        discountPrice: 170,
                        description: "Tour en grupo reducido con guía experto, visitas a todos los puntos destacados y entradas incluidas.",
                        type: "grupal",
                        maxPeople: 7,
                        isPromoted: true
                      }
                    ]} 
                    onSelectPlan={handleSelectPlan} 
                  />
                </TabsContent>
                
                <TabsContent value="itinerario" className="mt-0">
                  {tour.itineraryStops ? (
                    <TourItinerary stops={tour.itineraryStops} />
                  ) : (
                    <div className="text-center py-8">
                      <Info className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                      <p className="text-gray-500">No hay información detallada del itinerario disponible.</p>
                    </div>
                  )}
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
                    
                    {reviews.map((review) => (
                      <div key={review.id} className="pb-6 border-b border-gray-200 last:border-b-0">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            {review.avatar_url ? (
                              <img 
                                src={review.avatar_url} 
                                alt={review.user_name} 
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                                {review.user_name.charAt(0).toUpperCase()}
                              </div>
                            )}
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-medium">{review.user_name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              {renderStarRating(review.rating)}
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                            <p className="mt-2">{review.comment}</p>
                            
                            {review.images && review.images.length > 0 && (
                              <div className="flex gap-2 mt-3">
                                {review.images.map((image, i) => (
                                  <img
                                    key={i}
                                    src={image}
                                    alt={`Imagen compartida por ${review.user_name}`}
                                    className="w-16 h-16 object-cover rounded-md cursor-pointer"
                                  />
                                ))}
                              </div>
                            )}
                            
                            <div className="mt-3 flex items-center">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-gray-500 hover:text-red-600 flex items-center text-xs"
                                onClick={() => handleVoteHelpful(review.id)}
                              >
                                <ThumbsUp className="h-3.5 w-3.5 mr-1" />
                                Útil ({review.helpful_count || 0})
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="reservar" className="mt-0">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Reserva tu experiencia</h2>
                    
                    {selectedPlan ? (
                      <div className="mb-6 bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold mb-2">{selectedPlan.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{selectedPlan.description}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-red-600 font-bold text-xl">CHF {selectedPlan.discountPrice.toFixed(2)}</span>
                          {selectedPlan.regularPrice > selectedPlan.discountPrice && (
                            <span className="text-gray-500 line-through text-sm">CHF {selectedPlan.regularPrice.toFixed(2)}</span>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="mb-6">
                        <p className="text-gray-600">Selecciona un plan en la pestaña de descripción para continuar.</p>
                      </div>
                    )}
                    
                    {selectedPlan && (
                      <TourBookingForm 
                        tourId={tour.id} 
                        tourTitle={tour.title} 
                        planId={selectedPlan.id} 
                        planName={selectedPlan.name} 
                        price={selectedPlan.discountPrice}
                      />
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-xl font-bold mb-4">Reserva este tour</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="date" className="mb-2 block">Fecha</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className="w-full justify-start text-left font-normal"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP", { locale: es }) : (
                                <span className="text-gray-400">Selecciona una fecha</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              initialFocus
                              disabled={(date) => 
                                date < new Date() || (tour.availableDates && tour.availableDates.length > 0 && !isDateAvailable(date))
                              }
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      
                      <div>
                        <Label htmlFor="people" className="mb-2 block">Personas</Label>
                        <div className="flex items-center">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="h-10 w-10 rounded-r-none"
                            onClick={() => setPeople(prev => Math.max(1, prev - 1))}
                            disabled={people <= 1}
                          >
                            -
                          </Button>
                          <Input
                            id="people"
                            type="number"
                            value={people}
                            onChange={(e) => setPeople(parseInt(e.target.value) || 1)}
                            min={1}
                            max={7}
                            className="h-10 rounded-none text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="h-10 w-10 rounded-l-none"
                            onClick={() => setPeople(prev => Math.min(7, prev + 1))}
                            disabled={people >= 7}
                          >
                            +
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  
                  <CardFooter className="flex-col gap-4">
                    <div className="flex justify-between items-center w-full">
                      <span className="text-gray-500">Total</span>
                      <div className="text-right">
                        <div className="text-2xl font-bold">CHF {tour.price}</div>
                        <div className="text-sm text-gray-500">por persona</div>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full"
                      onClick={() => setActiveTab("reservar")}
                    >
                      Reservar ahora
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default TourDetail;
