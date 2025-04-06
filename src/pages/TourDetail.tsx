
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

// Actualizamos las imágenes del tour de Zürich con las nuevas imágenes subidas
const zurichPhotos = [
  "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",
  "/lovable-uploads/e241a7f1-e20f-4d40-bee8-382f20309a85.png", 
  "/lovable-uploads/73d17189-e053-4a89-b3bb-d15935eb6052.png",
  "/lovable-uploads/b78ed0b9-6570-4415-bd64-8395c90333b9.png",
  "/lovable-uploads/e4cc72a9-c5a0-420d-8e2e-8aedca4461de.png", 
  "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
  "/lovable-uploads/8e88880f-0dee-4c96-86e3-3035dc71e32d.png",
  "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png", 
  "/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png",
  "/lovable-uploads/2eca5d62-53c7-47ea-a14a-04cca3059383.png",
  "/lovable-uploads/3fc61a71-1403-4ff6-896b-71667f9a9b89.png",
  "/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png",
  "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
  "/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png"
];

// Tour Details de Zürich actualizado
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

    <p>Hablamos inglés y español para garantizar una comunicación fluida durante todo el recorrido. Además, personalizamos el itinerario según las preferencias de nuestros clientes; aunque tenemos un guion de viaje, nos adaptamos a tus gustos y necesidades. Nuestros tours se realizan en grupos pequeños (máximo 7 personas) para ofrecer una experiencia íntima y personalizada.</p>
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
    "Recogida en el hotel"
  ],
  images: zurichPhotos,
  availableDates: [],
  // Nueva información de precios con diferentes planes
  plans: [
    {
      id: "zurich-group",
      name: "Tour de Zúrich (Grupo)",
      regularPrice: 195,
      discountPrice: 170,
      description: "Tour en grupo reducido con guía experto, visitas a todos los puntos destacados y entradas incluidas.",
      type: "grupal",
      maxPeople: 7,
      isPromoted: true
    },
    {
      id: "zurich-private",
      name: "Tour de Zúrich (Privado)",
      regularPrice: 850,
      discountPrice: 750,
      description: "Tour privado exclusivo para tu grupo con recorrido personalizable y atención completamente dedicada.",
      type: "privado",
      maxPeople: 7
    },
    {
      id: "zurich-photo",
      name: "Tour de Zúrich con Sesión Fotográfica",
      regularPrice: 1200,
      discountPrice: 1050,
      description: "Tour privado que incluye sesión fotográfica profesional para capturar tus momentos más especiales en Suiza.",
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
      description: "Comenzamos el día con una visita a las impresionantes Cascadas del Rin, donde podrás admirar la majestuosidad y el poder de estas cataratas, las más grandes de Europa.",
      imageUrl: "/lovable-uploads/4bad000a-8435-4131-b5db-6e347627ae58.png",
      rating: 4.6,
      reviewCount: 19,
      includesEntry: false
    },
    {
      id: "zurich-city",
      title: "Zúrich",
      duration: "3 horas",
      description: "Continuamos con una visita a pie por la vibrante ciudad de Zúrich. Exploraremos sus calles adoquinadas y monumentos históricos, incluyendo la Bahnhofstrasse y el casco antiguo. Disfruta del ambiente único y la rica historia de la ciudad. Haremos una pausa para almorzar en uno de los acogedores restaurantes locales de Zúrich.",
      imageUrl: "/lovable-uploads/73d17189-e053-4a89-b3bb-d15935eb6052.png",
      includesEntry: false
    },
    {
      id: "lindt-chocolate",
      title: "Lindt Home of Chocolate",
      duration: "2 horas",
      description: "Después de comer, nos dirigiremos a la famosa fábrica de chocolate Lindt. Aquí, tendrás la oportunidad de aprender sobre el proceso de fabricación del chocolate y disfrutar de degustaciones deliciosas.",
      imageUrl: "/lovable-uploads/e241a7f1-e20f-4d40-bee8-382f20309a85.png",
      rating: 4.3,
      reviewCount: 564,
      includesEntry: true
    },
    {
      id: "zurich-return",
      title: "Zúrich",
      duration: "60 minutos",
      description: "Para finalizar el día, te llevaremos de regreso a tu hotel en Zúrich, asegurándonos de que hayas disfrutado de una jornada llena de maravillosos recuerdos y experiencias.",
      imageUrl: "/lovable-uploads/e4cc72a9-c5a0-420d-8e2e-8aedca4461de.png",
      includesEntry: false
    }
  ]
};

// Reseñas de TripAdvisor actualizadas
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
    comment: "Una experiencia inolvidable. La combinación de la ciudad, el chocolate y las cataratas es perfecta para un día completo. Nuestro guía fue muy atento y profesional. La fábrica de Lindt fue lo más destacado para mis hijos.",
    date: "septiembre 2023",
    tour_id: "zurich",
    helpful_count: 8
  },
  {
    id: "3",
    user_name: "TravelLover22",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/e2/0f/default-avatar-2020-16.jpg?w=100&h=100&s=1",
    rating: 4,
    comment: "Muy buen tour aunque un poco apresurado por momentos. Hubiera preferido más tiempo en las cataratas. La fábrica de chocolate es una visita obligada y el centro de Zúrich precioso. El guía tenía mucho conocimiento de la historia suiza.",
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
    comment: "Este tour tiene el equilibrio perfecto entre cultura, naturaleza y gastronomía. Zúrich es una ciudad preciosa, las cataratas son impresionantes y ¿a quién no le gusta el chocolate Lindt? El transporte fue cómodo y el guía muy profesional.",
    date: "noviembre 2023",
    tour_id: "zurich",
    helpful_count: 7
  },
  {
    id: "6",
    user_name: "Viajera_Barcelona",
    avatar_url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/df/19/default-avatar-2020-12.jpg?w=100&h=100&s=1",
    rating: 5,
    comment: "Excelente opción para conocer Zúrich y sus alrededores en un solo día. Las cataratas del Rin son impresionantes y la fábrica de chocolate Lindt es muy interesante. El guía fue muy amable y conocedor, nos contó muchas curiosidades sobre Suiza. Lo recomiendo 100%.",
    date: "diciembre 2023",
    tour_id: "zurich",
    helpful_count: 10
  },
  {
    id: "7",
    user_name: "FamiliaGomez2023",
    rating: 5,
    comment: "Hicimos este tour con nuestros dos hijos (8 y 10 años) y fue perfecto para toda la familia. A los niños les encantó la fábrica de chocolate y las cataratas. El guía supo adaptar las explicaciones para que ellos también entendieran y disfrutaran. El vehículo era muy confortable y nos recogieron puntualmente en el hotel.",
    date: "enero 2024",
    tour_id: "zurich",
    helpful_count: 14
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
  "zurich": zurichDetails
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

  // Cargar datos del tour desde Supabase y combinarlos con datos locales
  useEffect(() => {
    const fetchTourData = async () => {
      setLoading(true);
      
      // Si tenemos datos hardcoded para este tour, los usamos primero
      const hardcodedTour = tourId ? toursMap[tourId as keyof typeof toursMap] : undefined;
      
      if (hardcodedTour) {
        setTour(hardcodedTour);
        setReviews(tripAdvisorReviews.filter(review => review.tour_id === tourId));
      }

      try {
        // Intentamos cargar datos de Supabase
        if (tourId) {
          const { data, error } = await supabase
            .from('tours')
            .select('*')
            .eq('id', tourId)
            .maybeSingle();

          if (error) {
            console.error("Error fetching tour:", error);
          } else if (data) {
            // Convertir available_dates de la base de datos a objetos Date
            const dates = data.available_dates 
              ? data.available_dates.map((dateStr: string) => new Date(dateStr))
              : [];
            
            setAvailableDates(dates);
            
            // Combinar datos de Supabase con datos hardcoded si existen
            setTour(prev => ({
              ...prev,
              ...data,
              images: prev.images && prev.images.length > 0 ? prev.images : [data.image_url],
              availableDates: dates,
              // Asegurar que el rating no sea nulo para evitar errores en toFixed
              rating: data.rating || 0,
              reviewsCount: data.reviews_count || 0
            }));
            
            // Intentamos cargar reseñas desde Supabase
            const { data: reviewsData, error: reviewsError } = await supabase
              .from('reviews')
              .select('*')
              .eq('tour_id', tourId);
              
            if (reviewsError) {
              console.error("Error fetching reviews:", reviewsError);
            } else if (reviewsData && reviewsData.length > 0) {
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
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium">{review.user_name}</h4>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                            
                            <div className="my-1">
                              {renderStarRating(review.rating)}
                            </div>
                            
                            <p className="text-gray-700 mt-2">{review.comment}</p>
                            
                            {review.images && review.images.length > 0 && (
                              <div className="flex mt-3 space-x-2">
                                {review.images.map((img, idx) => (
                                  <img 
                                    key={idx}
                                    src={img} 
                                    alt={`Foto ${idx + 1} de ${review.user_name}`} 
                                    className="w-16 h-16 object-cover rounded-md"
                                  />
                                ))}
                              </div>
                            )}
                            
                            <div className="mt-3 flex items-center">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-gray-600 hover:text-red-600"
                                onClick={() => handleVoteHelpful(review.id)}
                              >
                                <ThumbsUp className="h-4 w-4 mr-2" />
                                Útil ({review.helpful_count || 0})
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {reviews.length === 0 && (
                      <div className="text-center py-8">
                        <MessageCircle className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                        <p className="text-gray-500">No hay opiniones para este tour todavía</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
                
                <TabsContent value="reservar" className="mt-0">
                  <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">
                      Reserva tu tour
                    </h2>
                    
                    <div className="mb-6">
                      {selectedPlan ? (
                        <div className="bg-gray-50 p-4 rounded-lg mb-6">
                          <p className="font-semibold">{selectedPlan.name}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            {selectedPlan.type === "grupal" ? "Tour en grupo" : "Tour privado"} (máx. {selectedPlan.maxPeople} personas)
                          </p>
                          <div className="flex items-center mt-2">
                            <span className="font-bold text-lg">CHF {selectedPlan.discountPrice.toFixed(2)}</span>
                            {selectedPlan.regularPrice > selectedPlan.discountPrice && (
                              <span className="text-sm ml-2 text-gray-500 line-through">
                                CHF {selectedPlan.regularPrice.toFixed(2)}
                              </span>
                            )}
                            <span className="text-sm ml-1 text-gray-500">/ por persona</span>
                          </div>
                        </div>
                      ) : (
                        <div className="mb-6">
                          <h3 className="font-semibold text-gray-900 mb-3">Selecciona un plan:</h3>
                          {tour.plans && tour.plans.map((plan: TourPlan) => (
                            <div 
                              key={plan.id} 
                              className="flex items-center justify-between border-b border-gray-200 py-3"
                            >
                              <div>
                                <p className="font-medium">{plan.name}</p>
                                <p className="text-sm text-gray-600">
                                  {plan.type === "grupal" ? "Tour en grupo" : "Tour privado"} (máx. {plan.maxPeople} personas)
                                </p>
                              </div>
                              <div className="flex items-center">
                                <div className="text-right mr-4">
                                  <div className="font-semibold">CHF {plan.discountPrice.toFixed(2)}</div>
                                  {plan.regularPrice > plan.discountPrice && (
                                    <div className="text-sm text-gray-500 line-through">
                                      CHF {plan.regularPrice.toFixed(2)}
                                    </div>
                                  )}
                                </div>
                                <Button 
                                  size="sm" 
                                  onClick={() => setSelectedPlan(plan)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Seleccionar
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <Label htmlFor="date" className="block text-sm font-medium mb-1">Fecha del tour</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              id="date"
                              variant="outline"
                              className="w-full justify-start text-left"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, 'PPP', { locale: es }) : <span>Seleccionar fecha</span>}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="center">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              disabled={(date) => {
                                const today = new Date();
                                today.setHours(0, 0, 0, 0);
                                // Deshabilitar fechas pasadas y fechas no disponibles
                                return date < today || !isDateAvailable(date);
                              }}
                              className="rounded-md border p-3 pointer-events-auto"
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      
                      <div>
                        <Label htmlFor="people" className="block text-sm font-medium mb-1">Número de personas</Label>
                        <div className="flex items-center">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => setPeople(prev => Math.max(1, prev - 1))}
                            disabled={people <= 1}
                          >-</Button>
                          <Input
                            id="people"
                            type="number"
                            min="1"
                            max={selectedPlan?.maxPeople || tour.maxPeople || 7}
                            className="h-10 w-16 text-center mx-2"
                            value={people}
                            onChange={(e) => {
                              const value = parseInt(e.target.value);
                              const maxPeople = selectedPlan?.maxPeople || tour.maxPeople || 7;
                              if (!isNaN(value) && value >= 1 && value <= maxPeople) {
                                setPeople(value);
                              }
                            }}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => setPeople(prev => Math.min(selectedPlan?.maxPeople || tour.maxPeople || 7, prev + 1))}
                            disabled={people >= (selectedPlan?.maxPeople || tour.maxPeople || 7)}
                          >+</Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between py-4 border-t border-b border-gray-200 mb-6">
                      <span className="font-bold text-lg">Total</span>
                      <span className="font-bold text-xl">
                        CHF {((selectedPlan?.discountPrice || tour.price) * people).toFixed(2)}
                      </span>
                    </div>
                    
                    <Button 
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold"
                      onClick={handleBooking}
                      disabled={!date || !selectedPlan}
                    >
                      Reservar ahora
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="mb-6 flex items-baseline justify-between">
                    <div className="text-2xl font-bold text-gray-900">
                      {selectedPlan ? `CHF ${selectedPlan.discountPrice.toFixed(2)}` : `CHF ${tour.price?.toFixed(2) || '0.00'}`}
                    </div>
                    <div className="text-sm text-gray-500">por persona</div>
                  </div>
                  
                  <Separator className="mb-6" />
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <Label htmlFor="tourType" className="block text-sm font-medium mb-1">Tipo de tour</Label>
                      <div className="bg-gray-50 p-2 rounded text-gray-800">
                        {selectedPlan?.name || `Tour de ${tour.title} (${tour.type || 'Grupo'})`}
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="dateSummary" className="block text-sm font-medium mb-1">Fecha del tour</Label>
                      <div className="text-gray-800">
                        {date ? format(date, 'PPP', { locale: es }) : 'Selecciona una fecha al reservar'}
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="peopleSummary" className="block text-sm font-medium mb-1">Número de personas</Label>
                      <div className="text-gray-800">
                        {people} {people === 1 ? 'persona' : 'personas'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between font-bold mb-6">
                    <span>Total</span>
                    <span>CHF {((selectedPlan?.discountPrice || tour.price) * people).toFixed(2)}</span>
                  </div>
                  
                  <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        className="w-full bg-red-600 hover:bg-red-700 text-white" 
                        onClick={handleBooking}
                      >
                        Reservar ahora
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Reserva tu tour</DialogTitle>
                        <DialogDescription>
                          Completa tus datos para reservar el tour {tour.title}.
                        </DialogDescription>
                      </DialogHeader>
                      <TourBookingForm 
                        tourId={tourId || ''} 
                        tourTitle={tour.title} 
                        selectedDate={date} 
                        numberOfPeople={people} 
                        price={selectedPlan?.discountPrice || tour.price} 
                        onClose={() => setIsBookingOpen(false)}
                      />
                    </DialogContent>
                  </Dialog>
                  
                  <div className="mt-5 space-y-3">
                    <Collapsible className="w-full">
                      <CollapsibleTrigger className="flex justify-between items-center w-full text-left py-1">
                        <span className="text-sm font-medium">Pago seguro</span>
                        <ChevronRight className="h-4 w-4 text-gray-500 transform rotate-90" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="text-xs text-gray-600 pt-1">
                        Todas nuestras transacciones son procesadas con encriptación SSL y verificación en dos pasos.
                      </CollapsibleContent>
                    </Collapsible>
                    
                    <Collapsible className="w-full">
                      <CollapsibleTrigger className="flex justify-between items-center w-full text-left py-1">
                        <span className="text-sm font-medium">Cancelación gratuita</span>
                        <ChevronRight className="h-4 w-4 text-gray-500 transform rotate-90" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="text-xs text-gray-600 pt-1">
                        Cancela hasta 48 horas antes del tour sin ningún cargo. Reembolso del 100% garantizado.
                      </CollapsibleContent>
                    </Collapsible>
                    
                    <Collapsible className="w-full">
                      <CollapsibleTrigger className="flex justify-between items-center w-full text-left py-1">
                        <span className="text-sm font-medium">Atención personalizada</span>
                        <ChevronRight className="h-4 w-4 text-gray-500 transform rotate-90" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="text-xs text-gray-600 pt-1">
                        Guías expertos con años de experiencia y conocimiento local para brindarte una experiencia única.
                      </CollapsibleContent>
                    </Collapsible>
                  </div>
                </CardContent>
                
                <CardFooter className="bg-gray-50 p-4 text-center text-xs text-gray-500 rounded-b-lg">
                  ¿Necesitas ayuda? Llámanos al +41 123 456 789
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default TourDetail;
