
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { 
  CalendarIcon, 
  Check, 
  ImageIcon, 
  MapPin, 
  Clock, 
  Users, 
  Tag, 
  ChevronRight, 
  Star, 
  MessageCircle, 
  ThumbsUp,
  Camera,
  Info
} from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger 
} from "@/components/ui/collapsible";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TourBookingForm from "@/components/tours/TourBookingForm";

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
  available_dates?: string[]; // Añadimos esta propiedad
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

const zurichPhotos = [
  "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png", 
  "/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png",
  "/lovable-uploads/2eca5d62-53c7-47ea-a14a-04cca3059383.png",
  "/lovable-uploads/3fc61a71-1403-4ff6-896b-71667f9a9b89.png",
  "/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png",
  "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
  "/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png"
];

// Tour Details for Zurich 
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
    <h3>Zúrich, Fábrica de Chocolate y Cataratas del Rin: Un Tour Inolvidable</h3>
    <p>¡Descubre lo mejor de la ciudad y sus alrededores en un solo día! Este tour combina la belleza histórica y cultural de Zúrich con dos de las atracciones más populares de Suiza: la moderna Fábrica de Chocolate Lindt y las espectaculares Cataratas del Rin.</p>
    
    <h3>¿Qué experiencias vivirás?</h3>
    <ul>
      <li>Recorrido guiado por el centro histórico de Zúrich, explorando calles medievales, iglesias emblemáticas y la célebre Bahnhofstrasse</li>
      <li>Visita a la moderna Fábrica de Chocolate Lindt donde aprenderás sobre la producción del famoso chocolate suizo con degustación incluida</li>
      <li>Impresionante visita a las Cataratas del Rin, las cascadas más grandes de Europa, donde podrás sentir la fuerza de la naturaleza</li>
      <li>Transporte privado cómodo durante todo el recorrido</li>
      <li>Guía profesional en español que compartirá historias fascinantes y curiosidades locales</li>
    </ul>
    
    <h3>Itinerario detallado</h3>
    <p><strong>09:00</strong> - Recogida en tu hotel en Zúrich o punto acordado</p>
    <p><strong>09:30-11:30</strong> - Tour por el casco histórico de Zúrich: visitaremos la Catedral Grossmünster con sus icónicas torres gemelas, la iglesia Fraumünster famosa por sus vidrieras diseñadas por Marc Chagall, y pasearemos por la elegante Bahnhofstrasse, una de las calles comerciales más exclusivas del mundo.</p>
    <p><strong>11:30-12:30</strong> - Tiempo libre para almorzar en un restaurante local (no incluido en el precio)</p>
    <p><strong>12:30-14:30</strong> - Visita a la Fábrica de Chocolate Lindt: descubrirás el proceso de elaboración del chocolate suizo y participarás en una degustación premium</p>
    <p><strong>15:00-16:30</strong> - Visita a las Cataratas del Rin: contemplarás la impresionante fuerza de la naturaleza desde diferentes miradores y tendrás tiempo para tomar fotografías espectaculares</p>
    <p><strong>17:00</strong> - Regreso a Zúrich</p>
    
    <h3>¿Qué está incluido?</h3>
    <ul>
      <li>Transporte privado en vehículo confortable con aire acondicionado</li>
      <li>Guía profesional de habla hispana</li>
      <li>Entrada a la Fábrica de Chocolate Lindt con tour guiado y degustación</li>
      <li>Visita a las Cataratas del Rin</li>
      <li>Recogida y regreso al hotel (dentro de la ciudad de Zúrich)</li>
      <li>Agua embotellada durante el tour</li>
    </ul>
    
    <h3>¿Qué no está incluido?</h3>
    <ul>
      <li>Almuerzo y otras comidas o bebidas no especificadas</li>
      <li>Propinas para el guía y conductor (voluntarias)</li>
      <li>Gastos personales o compras durante el tour</li>
    </ul>
    
    <h3>Información práctica</h3>
    <ul>
      <li>Se recomienda llevar ropa cómoda y calzado adecuado para caminar</li>
      <li>Es aconsejable traer una chaqueta impermeable o paraguas (el clima suizo puede ser variable)</li>
      <li>No olvides tu cámara para capturar los momentos inolvidables</li>
      <li>Tour disponible todo el año (horarios de visita a la Fábrica Lindt pueden variar según temporada)</li>
      <li>Idiomas disponibles: Español, Inglés, Francés, Alemán (bajo petición)</li>
    </ul>
  `,
  features: [
    "Visita a las Cataratas del Rin", 
    "Recorrido a pie por Zúrich", 
    "Visita a la Fábrica de Chocolate Lindt", 
    "Degustación de chocolate premium", 
    "Guía en español e inglés", 
    "Transporte privado",
    "Grupos reducidos (máx. 7 personas)"
  ],
  images: zurichPhotos,
  availableDates: []
};

// Reseñas de TripAdvisor tomadas como referencia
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
  const [tour, setTour] = useState(defaultTour);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState<Date | undefined>();
  const [people, setPeople] = useState(1);
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("descripcion");
  const [reviews, setReviews] = useState<Review[]>([]);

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
                <Carousel className="w-full">
                  <CarouselContent>
                    {tour.images && tour.images.length > 0 ? 
                      tour.images.map((img, index) => (
                        <CarouselItem key={index}>
                          <div className="overflow-hidden rounded-lg aspect-video">
                            <img 
                              src={img} 
                              alt={`${tour.title} - Imagen ${index + 1}`} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </CarouselItem>
                      )) : 
                      <CarouselItem>
                        <div className="flex items-center justify-center rounded-lg aspect-video bg-gray-200">
                          <ImageIcon className="h-12 w-12 text-gray-400" />
                        </div>
                      </CarouselItem>
                    }
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
              
              <Tabs defaultValue="descripcion" className="mb-8" value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-3 mb-4">
                  <TabsTrigger value="descripcion">Descripción</TabsTrigger>
                  <TabsTrigger value="informacion">Información Práctica</TabsTrigger>
                  <TabsTrigger value="opiniones">Opiniones ({reviews.length})</TabsTrigger>
                </TabsList>
                
                <TabsContent value="descripcion" className="mt-0">
                  <div className="prose max-w-none">
                    <p className="text-gray-700 mb-4 text-lg">{tour.description}</p>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que incluye este tour</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {tour.features && tour.features.map((feature, index) => (
                        <div key={index} className="flex items-start">
                          <Check className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    {tour.detailedDescription && (
                      <div className="mb-8">
                        <div dangerouslySetInnerHTML={{ __html: tour.detailedDescription }} />
                      </div>
                    )}
                  </div>
                </TabsContent>
                
                <TabsContent value="informacion" className="mt-0">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2 mb-3">
                        <MapPin className="h-5 w-5 text-red-600" /> Punto de encuentro
                      </h3>
                      <p>Recogida en su hotel en Zúrich o lugar acordado dentro de la ciudad</p>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2 mb-3">
                        <Clock className="h-5 w-5 text-red-600" /> Duración
                      </h3>
                      <p>8 horas aprox. (09:00 - 17:00)</p>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2 mb-3">
                        <Info className="h-5 w-5 text-red-600" /> Importante
                      </h3>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Se requiere un mínimo de 2 personas para realizar el tour</li>
                        <li>Cancelación gratuita hasta 48 horas antes del inicio</li>
                        <li>Traer ropa y calzado cómodos para caminar</li>
                        <li>El almuerzo no está incluido en el precio</li>
                        <li>Los niños deben ir acompañados por un adulto</li>
                        <li>Accesible para personas con movilidad reducida (avisar al reservar)</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2 mb-3">
                        <Camera className="h-5 w-5 text-red-600" /> No olvides
                      </h3>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Cámara para capturar los momentos inolvidables</li>
                        <li>Paraguas o impermeable (el clima suizo puede ser variable)</li>
                        <li>Identificación personal y tarjeta de crédito</li>
                        <li>Botella de agua recargable</li>
                      </ul>
                    </div>
                  </div>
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
              </Tabs>
            </div>
            
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="mb-6 flex items-baseline justify-between">
                    <div className="text-2xl font-bold text-gray-900">{tour.price} CHF</div>
                    <div className="text-sm text-gray-500">por persona</div>
                  </div>
                  
                  <Separator className="mb-6" />
                  
                  <div className="space-y-4 mb-6">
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
                          max={tour.maxPeople || 10}
                          className="h-10 w-16 text-center mx-2"
                          value={people}
                          onChange={(e) => {
                            const value = parseInt(e.target.value);
                            if (!isNaN(value) && value >= 1 && value <= (tour.maxPeople || 10)) {
                              setPeople(value);
                            }
                          }}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => setPeople(prev => Math.min(tour.maxPeople || 10, prev + 1))}
                          disabled={people >= (tour.maxPeople || 10)}
                        >+</Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between font-bold mb-6">
                    <span>Total</span>
                    <span>{(tour.price * people).toFixed(2)} CHF</span>
                  </div>
                  
                  <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-red-600 hover:bg-red-700 text-white" onClick={handleBooking}>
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
                        price={tour.price} 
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
