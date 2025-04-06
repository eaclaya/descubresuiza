
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, Check, ImageIcon, MapPin, Clock, Users, Tag, ChevronRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  title: "Tour de Zúrich",
  price: 170,
  duration: "1 día (8 horas)",
  rating: 4.9,
  reviewsCount: 28,
  type: "grupal",
  maxPeople: 7,
  description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza en un tour inolvidable por la ciudad financiera más importante de Suiza.",
  detailedDescription: `
    <h3>Zúrich: La Joya de Suiza</h3>
    <p>Recorre la ciudad más grande de Suiza y descubre su fascinante historia y cultura mientras exploramos sus emblemáticos barrios, calles históricas y la impresionante belleza natural que la rodea.</p>
    
    <h3>Lo Que Incluye Este Tour</h3>
    <ul>
      <li>Visita guiada por el centro histórico de Zúrich</li>
      <li>Recorrido a orillas del impresionante Lago de Zúrich</li>
      <li>Visita a las majestuosas Cataratas del Rin</li>
      <li>Entrada a la Fábrica de Chocolate Lindt con degustación</li>
      <li>Visita a la famosa calle Bahnhofstrasse</li>
      <li>Guía profesional en español e inglés durante todo el recorrido</li>
      <li>Transporte privado para todo el tour</li>
    </ul>
    
    <h3>Itinerario</h3>
    <p><strong>Mañana:</strong> Comenzamos nuestro día visitando el centro histórico de Zúrich. Recorreremos calles medievales, veremos la iglesia Grossmünster con sus icónicas torres gemelas, la Fraumünster con sus extraordinarias vidrieras y la elegante calle Bahnhofstrasse, conocida por sus tiendas de lujo. Disfrutaremos de un paseo por las orillas del Lago de Zúrich con vistas panorámicas de los Alpes.</p>
    
    <p><strong>Mediodía:</strong> Haremos una pausa para el almuerzo (no incluido) en un pintoresco restaurante local donde podrás degustar la gastronomía suiza.</p>
    
    <p><strong>Tarde:</strong> Nos dirigiremos hacia las espectaculares Cataratas del Rin, las cascadas más grandes de Europa. Después visitaremos la Fábrica de Chocolate Lindt donde conocerás el proceso de elaboración del chocolate suizo y disfrutarás de una degustación premium.</p>
    
    <h3>Detalles Prácticos</h3>
    <ul>
      <li>Punto de encuentro: Lobby de tu hotel o lugar acordado en Zúrich</li>
      <li>Hora de inicio: 9:00 AM</li>
      <li>Duración: 8 horas aproximadamente</li>
      <li>Nivel de actividad: Moderado (incluye caminatas por la ciudad)</li>
      <li>Transporte: Privado</li>
      <li>Guía: En español e inglés</li>
      <li>Precio: 170 CHF por persona</li>
    </ul>
    
    <h3>Recomendaciones</h3>
    <ul>
      <li>Usar calzado cómodo para caminar</li>
      <li>Traer una chaqueta ligera (incluso en verano) para las Cataratas del Rin</li>
      <li>Cámara para capturar los momentos inolvidables</li>
      <li>Paraguas o impermeable (el clima en Suiza puede ser variable)</li>
    </ul>
  `,
  features: [
    "Visita a las Cascadas del Rin", 
    "Recorrido a pie por Zúrich", 
    "Visita a la Fábrica de Chocolate Lindt", 
    "Degustación de chocolate", 
    "Guía en español e inglés", 
    "Grupos reducidos (máx. 7 personas)"
  ],
  images: zurichPhotos,
  availableDates: []
};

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

  // Cargar datos del tour desde Supabase y combinarlos con datos locales
  useEffect(() => {
    const fetchTourData = async () => {
      setLoading(true);
      
      // Si tenemos datos hardcoded para este tour, los usamos primero
      const hardcodedTour = tourId ? toursMap[tourId as keyof typeof toursMap] : undefined;
      
      if (hardcodedTour) {
        setTour(hardcodedTour);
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
              availableDates: dates
            }));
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
        
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{tour.title}</h1>
              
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
              
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Descripción</h2>
                <p className="text-gray-700">{tour.description}</p>
              </div>
              
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Lo que incluye este tour</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tour.features && tour.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {tour.detailedDescription && (
                <div className="mb-8 prose max-w-none">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Detalles del Tour</h2>
                  <div dangerouslySetInnerHTML={{ __html: tour.detailedDescription }} />
                </div>
              )}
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
                  
                  <p className="text-xs text-gray-500 mt-4 text-center">
                    Cancelación gratuita hasta 48 horas antes del tour
                  </p>
                </CardContent>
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
