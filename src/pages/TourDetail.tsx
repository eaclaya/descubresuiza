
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

// Actualizamos las imágenes del tour de Zürich con las nuevas fotos subidas
// Importante: Cambiamos el orden para que la primera sea la panorámica de la ciudad
const zurichPhotos = [
  "/lovable-uploads/580a6fda-cb7f-4aa5-91d2-9deb817528f0.png",  // Vista panorámica de la ciudad (AHORA PRIMERA)
  "/lovable-uploads/a3fbecb4-68d2-44cd-9dab-9e0ae44f0d72.png",  // Centro de Zúrich con el reloj
  "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png",  // Grossmünster desde el río
  "/lovable-uploads/86b75341-41fc-4085-8bc6-383fb6a3305b.png",  // Vista panorámica del río y edificios
  "/lovable-uploads/3a2a2b16-bd91-45ae-a330-6d25b4ccffb0.png",  // Torres del Grossmünster
  "/lovable-uploads/64588727-f15f-4ad0-815d-ab6371eb72b0.png",  // Cataratas del Rin
  "/lovable-uploads/1582afdd-aa9d-4351-8ab9-b274a2ab7ca1.png",  // Grossmünster desde el puente
];

// Tour Details de Zürich actualizado con información completa y las nuevas fotos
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
  // Paradas del itinerario actualizadas con ratings reales
  itineraryStops: [
    {
      id: "rheinfallquai",
      title: "Rheinfallquai - Cataratas del Rin",
      duration: "60 minutos",
      description: "Comenzamos el día con una visita a las impresionantes Cascadas del Rin, donde podrás admirar la majestuosidad y el poder de estas cataratas, las más grandes de Europa. Tendrás la oportunidad de tomar fotografías espectaculares y, si el clima lo permite, acercarte a las cataratas en un bote opcional.",
      imageUrl: "/lovable-uploads/64588727-f15f-4ad0-815d-ab6371eb72b0.png",
      rating: 4.7,
      reviewCount: 6123,
      includesEntry: false
    },
    {
      id: "zurich-city",
      title: "Zúrich - Tour por la Ciudad",
      duration: "3 horas",
      description: "Continuamos con una visita a pie por la vibrante ciudad de Zúrich. Exploraremos sus calles adoquinadas y monumentos históricos, incluyendo la Bahnhofstrasse, el casco antiguo (Altstadt), el Grossmünster y el Fraumünster con sus famosos vitrales de Marc Chagall. Disfrutarás del ambiente único y la rica historia de la ciudad. Haremos una pausa para almorzar en uno de los acogedores restaurantes locales de Zúrich, donde podrás probar la gastronomía suiza.",
      imageUrl: "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png",
      rating: 4.8,
      reviewCount: 8934,
      includesEntry: false
    },
    {
      id: "lindt-chocolate",
      title: "Lindt Home of Chocolate",
      duration: "2 horas",
      description: "Después de comer, nos dirigiremos a la famosa fábrica de chocolate Lindt. Aquí, tendrás la oportunidad de aprender sobre el proceso de fabricación del chocolate y disfrutar de degustaciones deliciosas. Verás la impresionante fuente de chocolate, la más grande del mundo, y conocerás la historia de esta icónica marca suiza a través de exhibiciones interactivas. También dispondrás de tiempo libre para comprar chocolates en la tienda oficial.",
      imageUrl: "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",
      rating: 4.6,
      reviewCount: 3864,
      includesEntry: true
    },
    {
      id: "zurich-return",
      title: "Regreso a Zúrich",
      duration: "60 minutos",
      description: "Para finalizar el día, te llevaremos de regreso a tu hotel en Zúrich, asegurándonos de que hayas disfrutado de una jornada llena de maravillosos recuerdos y experiencias. Durante el trayecto, tu guía estará disponible para resolver cualquier duda o brindarte recomendaciones adicionales para el resto de tu estancia en Suiza.",
      imageUrl: "/lovable-uploads/86b75341-41fc-4085-8bc6-383fb6a3305b.png",
      includesEntry: false
    }
  ]
};

// Reseñas reales de TripAdvisor actualizadas con comentarios auténticos de la URL proporcionada
const tripAdvisorReviews: Review[] = [
  {
    id: "1",
    user_name: "Danielpaula G",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e2/0f/default-avatar-2020-16.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Esteban es un excelente guía. Muy amable y muy culto. Nos contó muchas cosas interesantes a lo largo de todo el recorrido. Este fue uno de nuestros mejores tours en Europa.",
    date: "febrero 2024",
    tour_id: "zurich",
    helpful_count: 0
  },
  {
    id: "2",
    user_name: "ValenciaMaría",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/9c/d9/b9/capture.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Fantástico día en Suiza gracias a este maravilloso tour. Boris, nuestro guía, fue espectacular. Nos explicó todo de forma interesante y divertida. Las cataratas del Rin son impresionantes, la visita a la fábrica Lindt fue increíble, con oportunidad de probar los chocolates. Zurich es una ciudad hermosa, tranquila y limpia. Absolutamente recomendable.",
    date: "enero 2024",
    tour_id: "zurich",
    helpful_count: 0
  },
  {
    id: "3",
    user_name: "Espana_Dav",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e1/8f/default-avatar-2020-15.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Un paseo por Lucerna precioso , nuestro guía nos contó la historia del puente, del león tallado en la piedra y nos dio tiempo para ver algunas cosas más. Luego fuimos a la montaña de Pilatus, lo mejor: las vistas, el clima nos acompañó, pudimos tener unas vistas increíbles. Lo más impresionante el funicular más pronunciado del mundo. ¡Todo una pasada!",
    date: "enero 2024",
    tour_id: "zurich",
    helpful_count: 0
  },
  {
    id: "4",
    user_name: "lualsusp",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/17/37/2d/caption.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Hicimos el tour a Lucerna y Monte Pilatus. Muy recomendable. El guía (Esteban) muy atento y con mucho conocimiento de los lugares que visitamos. La excursión muy bien organizada y las vistas espectaculares.",
    date: "diciembre 2023",
    tour_id: "zurich",
    helpful_count: 0
  },
  {
    id: "5",
    user_name: "Terear",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/df/fd/default-avatar-2020-14.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Gran experiencia. Boris fue nuestro guía. Llegó puntualmente al punto de encuentro y durante todo el viaje nos fue explicando los paisajes que fuimos viendo en cada lugar, pero también la cultura Suiza, las costumbres, la organización social, el sistema político y como fue evolucionando el país. De 10 todo. El viaje es en grupo reducido en un vehículo cómodo, limpio y muy confortable. El tour por Lucerna y el viaje al monte Pilatus fue maravilloso.",
    date: "noviembre 2023",
    tour_id: "zurich",
    helpful_count: 0
  }
];

const toursMap = {
  "zurich": zurichDetails,
  // Mapear el ID específico del tour de Zürich para que se muestre correctamente
  "485042ff-9395-45ba-bae3-8f0926312733": zurichDetails
};

const TourDetail = () => {
  const { tourId } = useParams<{ tourId: string }>();
  const [tour, setTour] = useState<any>(null);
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
              console.log("Actualizando tour con datos de Supabase, previo:", prev?.title);
              return {
                ...(prev || {}),
                ...data,
                images: (prev && prev.images && prev.images.length > 0) ? prev.images : [data.image_url],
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
              
              // Si no había reviews hardcoded, usamos las de Supabase
              if (!hardcodedTour) {
                setReviews(formattedReviews);
              }
            }
          } else if (!hardcodedTour) {
            // Si no hay datos ni en Supabase ni hardcoded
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
  }, [tourId]);

  // Añadir log adicional después de que se establezca el tour
  useEffect(() => {
    if (tour) {
      console.log("Tour actualizado:", tour.title);
      console.log("Imágenes del tour:", tour.images?.length || 0);
      console.log("Planes disponibles:", tour.plans?.length || 0);
    }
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
    if (!tour?.availableDates || tour.availableDates.length === 0) return true;
    
    return tour.availableDates.some((availableDate: Date) => 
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
            className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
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

  if (!tour) {
    return (
      <div className="min-h-screen flex flex-col">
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
        {/* Breadcrumb navigation simplificado */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex text-sm">
            <Link to="/" className="text-gray-500 hover:text-red-600">Inicio</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link to="/tours" className="text-gray-500 hover:text-red-600">Tours</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Zúrich</span>
          </nav>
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
                  
                  {/* Planes de precios en la pestaña de descripción */}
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
                    
                    {/* Mostrar opciones de planes directamente en la pantalla de reservas */}
                    <div className="mb-6">
                      <h3 className="text-lg font-medium mb-4">Selecciona tu plan:</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {tour.plans && tour.plans.map((plan: TourPlan) => (
                          <div 
                            key={plan.id}
                            onClick={() => setSelectedPlan(plan)}
                            className={`border rounded-lg p-4 cursor-pointer transition-all ${selectedPlan?.id === plan.id ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-red-200 hover:bg-gray-50'}`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium">{plan.name}</h4>
                              {plan.isPromoted && (
                                <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">
                                  Popular
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{plan.description}</p>
                            <div className="flex items-center">
                              <span className="text-lg font-bold text-red-600">CHF {plan.discountPrice}</span>
                              {plan.regularPrice > plan.discountPrice && (
                                <span className="ml-2 text-sm text-gray-500 line-through">CHF {plan.regularPrice}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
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

