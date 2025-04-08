import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Breadcrumb, 
  BreadcrumbList, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbSeparator,
  BreadcrumbPage 
} from "@/components/ui/breadcrumb";
import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, MapPin, Clock, Users, Star, Check, MailIcon, PhoneIcon, Info } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import TourPricing from "@/components/tours/TourPricing";
import TourMap from "@/components/tours/TourMap";
import TourItinerary from "@/components/tours/TourItinerary";
import TourBookingForm from "@/components/tours/TourBookingForm";
import TourImages from "@/components/tours/TourImages";
import { supabase } from "@/integrations/supabase/client";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";

interface TourDetailProps {
  tourId?: string;
  makeStickyBookingForm?: boolean;
  mainImage?: string;
}

const TourDetail: React.FC<TourDetailProps> = ({ 
  tourId: providedTourId,
  makeStickyBookingForm = false,
  mainImage
}) => {
  const { tourId: routeTourId } = useParams<{ tourId: string }>();
  const tourId = providedTourId || routeTourId;
  const [tour, setTour] = useState<{
    id: string;
    title: string;
    description: string;
    price: number;
    regularPrice?: number;
    duration: string;
    features: string[];
    image_url: string;
    images?: string[];
    type?: string;
    max_people?: number;
    rating?: number;
    reviewsCount?: number;
    location?: string;
  } | null>(null);
  const [selectedTourPlan, setselectedTourPlan] = useState("grupal");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [bookingFormVisible, setBookingFormVisible] = useState(false);
  const [isBookingFormSticky, setIsBookingFormSticky] = useState(makeStickyBookingForm);
  
  const tourPlans = {
    "zurich": {
      group: { regular: 195, discount: 170 },
      private: { regular: 850, discount: 750 },
      photoSession: { regular: 1200, discount: 1050 }
    },
    "alpes": {
      group: { regular: 250, discount: 220 },
      private: { regular: 1100, discount: 950 },
      photoSession: { regular: 1400, discount: 1250 }
    },
    "appenzell": {
      group: { regular: 205, discount: 180 },
      private: { regular: 850, discount: 750 },
      photoSession: { regular: 1200, discount: 1050 }
    },
    "pack": {
      group: { regular: 2550, discount: 1850 },
      private: { regular: 2550, discount: 1850 },
      photoSession: { regular: 3200, discount: 2450 }
    }
  };
  
  const selectTourPlan = (plan: string) => {
    setselectedTourPlan(plan);
  };
  
  const filterDates = (date: Date): boolean => {
    return availableDates.some(availableDate => {
      return (
        date.getFullYear() === availableDate.getFullYear() &&
        date.getMonth() === availableDate.getMonth() &&
        date.getDate() === availableDate.getDate()
      );
    });
  };

  useEffect(() => {
    const fetchTourData = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('tours')
          .select('*')
          .eq('id', tourId)
          .single();
        
        if (error) {
          throw error;
        }
        
        if (data) {
          setTour(data);
        } else {
          const defaultTours = [
            {
              id: "zurich",
              title: "Tour de Zúrich",
              description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura y gastronomía en un tour inolvidable por la ciudad...",
              price: 170,
              regularPrice: 195,
              duration: "1 día",
              features: [
                "Visita a las Cascadas del Rin", 
                "Recorrido a pie por Zúrich", 
                "Visita a la Fábrica de Chocolate Lindt"
              ],
              image_url: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
              type: "grupal",
              max_people: 7,
              rating: 4.9,
              reviewsCount: 28,
              location: "Zúrich"
            },
            {
              id: "interlaken",
              title: "Tour de Interlaken y región de Jungfrau",
              description: "Explora Interlaken, la puerta de entrada a los Alpes suizos, y maravíllate con sus impresionantes paisajes y actividades al aire libre en la región de Jungfrau.",
              price: 190,
              regularPrice: 210,
              duration: "1 día",
              features: ["Recorrido por el centro de Interlaken", "Visita al mirador de Harder Kulm", "Experiencia en barco por el lago Brienz"],
              image_url: "https://images.unsplash.com/photo-1520100021585-8231b16c5221?q=80&w=1170",
              type: "grupal",
              max_people: 6,
              rating: 4.8,
              reviewsCount: 15,
              location: "Interlaken"
            },
            {
              id: "lucerna",
              title: "Tour de Lucerna y Monte Pilatus",
              description: "Visita la encantadora ciudad de Lucerna, con su famoso Puente de la Capilla y sube al impresionante Monte Pilatus para disfrutar de vistas panorámicas.",
              price: 160,
              regularPrice: 180,
              duration: "1 día",
              features: ["Visita al Puente de la Capilla", "Ascenso al Monte Pilatus", "Recorrido por el casco antiguo"],
              image_url: "https://images.unsplash.com/photo-1574368726242-9d7ca8802d3f?q=80&w=1170",
              type: "privado",
              max_people: 4,
              rating: 4.7,
              reviewsCount: 23,
              location: "Lucerna"
            },
            {
              id: "berna",
              title: "Tour de Berna, Capital de Suiza",
              description: "Explora la pintoresca capital de Suiza, Patrimonio de la Humanidad por la UNESCO, con sus calles medievales y encantadoras fuentes históricas.",
              price: 155,
              regularPrice: 175,
              duration: "6 horas",
              features: ["Visita al casco histórico", "Torre del Reloj (Zytglogge)", "Foso de los osos"],
              image_url: "https://images.unsplash.com/photo-1599828132297-12b789326f22?q=80&w=1035&auto=format&fit=crop",
              type: "grupal",
              max_people: 8,
              rating: 4.6,
              reviewsCount: 19,
              location: "Berna"
            },
            {
              id: "alpes",
              title: "Tour de los Alpes Suizos",
              description: "Descubre los majestuosos Alpes suizos con un recorrido por paisajes impresionantes y los rincones más emblemáticos de la región.",
              price: 220,
              regularPrice: 250,
              duration: "1 día",
              features: [
                "Visita al Lago Lungern", 
                "Cataratas de Giessbach", 
                "Recorrido por Grindelwald",
                "Valle de Lauterbrunnen"
              ],
              image_url: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
              type: "grupal",
              max_people: 7,
              rating: 4.8,
              reviewsCount: 22,
              location: "Alpes Suizos"
            },
            {
              id: "appenzell",
              title: "Tour de Appenzell",
              description: "Disfruta de un día completo de aventura, cultura y gastronomía en la auténtica región suiza de Appenzell, uno de los destinos más pintorescos de Suiza.",
              price: 180,
              regularPrice: 205,
              duration: "1 día",
              features: [
                "Tobogán alpino Kronberg Schlitteln", 
                "Pueblo de Appenzell", 
                "Cervecería Brauerei Locher",
                "Museo del Chocolate Chocolarium"
              ],
              image_url: "https://images.unsplash.com/photo-1458668383970-8ddd3927deed?q=80&w=1170",
              type: "grupal",
              max_people: 7,
              rating: 4.7,
              reviewsCount: 16,
              location: "Appenzell"
            },
            {
              id: "pack",
              title: "Pack Promocional 3 Tours Privados",
              description: "¡Descubre lo mejor de Suiza en tan solo 3 días con nuestro exclusivo pack promocional! Combina Zúrich, Alpes y Appenzell en una experiencia completa.",
              price: 1850,
              regularPrice: 2550,
              duration: "3 días",
              features: [
                "Tour privado por Zúrich", 
                "Exploración de los Alpes Suizos", 
                "Descubrimiento de Appenzell",
                "Guía exclusivo multilingüe los 3 días"
              ],
              image_url: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
              type: "privado",
              max_people: 6,
              rating: 5.0,
              reviewsCount: 8,
              location: "Zúrich, Alpes y Appenzell"
            }
          ];
          
          const defaultTour = defaultTours.find(t => t.id === tourId);
          if (defaultTour) {
            setTour(defaultTour);
          } else {
            console.error("Tour no encontrado localmente:", tourId);
            setTour(null);
          }
        }
      } catch (error) {
        console.error("Error al cargar el tour:", error);
        setTour(null);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchTourData();
  }, [tourId]);

  const getItineraryStops = () => {
    if (tourId === 'zurich') {
      return [
        {
          id: "cascadas-rin",
          title: "Cascadas del Rin",
          duration: "1 hora",
          description: "Visita las impresionantes Cascadas del Rin, las cataratas más grandes de Europa. Disfruta de vistas panorámicas y siéntete pequeño ante la fuerza de la naturaleza.",
          imageUrl: "https://images.unsplash.com/photo-1600001532782-65caca903b3e?q=80&w=1000",
          rating: 4.8,
          reviewCount: 245,
          includesEntry: true
        },
        {
          id: "centro-zurich",
          title: "Centro histórico de Zúrich",
          duration: "2 horas",
          description: "Recorrido a pie por el centro histórico de Zúrich. Descubre sus calles medievales, la famosa Bahnhofstrasse, la iglesia Grossmünster y la orilla del lago.",
          imageUrl: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?q=80&w=1287",
          rating: 4.9,
          reviewCount: 187
        },
        {
          id: "fabrica-lindt",
          title: "Fábrica de Chocolate Lindt",
          duration: "1.5 horas",
          description: "Visita al Lindt Home of Chocolate. Recorre el museo interactivo, aprende sobre el proceso de fabricación y disfruta de una degustación de chocolates premium.",
          imageUrl: "https://images.unsplash.com/photo-1553452118-621e1f860f43?q=80&w=1287",
          rating: 4.7,
          reviewCount: 163,
          includesEntry: true
        }
      ];
    } else if (tourId === 'alpes') {
      return [
        {
          id: "lago-lungern",
          title: "Lago Lungern",
          duration: "1 hora",
          description: "Parada en el impresionante Lago Lungern, uno de los lagos alpinos más hermosos de Suiza, con sus aguas turquesas rodeadas de montañas.",
          imageUrl: "https://images.unsplash.com/photo-1594069758873-e79e9075eb7d?q=80&w=1170",
          rating: 4.9,
          reviewCount: 125
        },
        {
          id: "cataratas-giessbach",
          title: "Cataratas de Giessbach",
          duration: "1.5 horas",
          description: "Visita a estas espectaculares cascadas que fluyen a través de 14 etapas hacia el Lago de Brienz, ofreciendo un paisaje de ensueño.",
          imageUrl: "https://images.unsplash.com/photo-1565543314615-e9fa403fe5f8?q=80&w=1287",
          rating: 4.7,
          reviewCount: 98,
          includesEntry: true
        },
        {
          id: "grindelwald",
          title: "Grindelwald",
          duration: "2 horas",
          description: "Visita al pintoresco pueblo alpino de Grindelwald, famoso por sus vistas a la cara norte del Eiger y su entorno de postal.",
          imageUrl: "https://images.unsplash.com/photo-1531410039997-305813882ef8?q=80&w=1287",
          rating: 4.9,
          reviewCount: 187
        },
        {
          id: "lauterbrunnen",
          title: "Valle de Lauterbrunnen",
          duration: "1.5 horas",
          description: "Recorrido por el valle con 72 cascadas, incluyendo la famosa cascada Staubbach y los impresionantes acantilados verticales.",
          imageUrl: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?q=80&w=1287",
          rating: 5.0,
          reviewCount: 210
        }
      ];
    } else {
      return [
        {
          id: "stop-1",
          title: "Primera parada",
          duration: "1 hora",
          description: "Descripción de la primera parada del tour.",
          imageUrl: "https://images.unsplash.com/photo-1531410039997-305813882ef8?q=80&w=1287",
          rating: 4.5,
          reviewCount: 100
        },
        {
          id: "stop-2",
          title: "Segunda parada",
          duration: "1.5 horas",
          description: "Descripción de la segunda parada del tour.",
          imageUrl: "https://images.unsplash.com/photo-1594069758873-e79e9075eb7d?q=80&w=1170",
          rating: 4.7,
          reviewCount: 120
        }
      ];
    }
  };

  const images = [
    "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
    "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
    "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=1170",
    "https://images.unsplash.com/photo-1516095094646-ecf0f6fa09e7?q=80&w=1287",
    "https://images.unsplash.com/photo-1508162172447-c76327eca45e?q=80&w=1170",
  ];

  const getTourPricingData = () => {
    if (!tourId || !tourPlans[tourId as keyof typeof tourPlans]) return null;
    
    const tourPlanData = {
      group: tourPlans[tourId as keyof typeof tourPlans].group,
      private: tourPlans[tourId as keyof typeof tourPlans].private,
      photoSession: tourPlans[tourId as keyof typeof tourPlans].photoSession,
    };
    
    return {
      tourPlans: tourPlanData,
      tourId: tourId,
      tourTitle: tour?.title || "Tour"
    };
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{tour ? tour.title + " | Descubre Suiza" : "Cargando..."}</title>
        <meta 
          name="description" 
          content={tour ? tour.description : "Descubre nuestros tours en Suiza"} 
        />
        <meta 
          name="keywords" 
          content={tour ? tour.features.join(", ") : "tours suiza"} 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        <section className="relative h-[40vh] md:h-[50vh] lg:h-[60vh] bg-gray-100 overflow-hidden">
          {tour && (
            <img 
              src={tour.image_url} 
              alt={tour.title} 
              className="absolute inset-0 w-full h-full object-cover object-center" 
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="container mx-auto px-4 h-full flex items-end pb-12 relative z-10">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/">Inicio</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/tours">Tours</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{tour ? tour.title : "Cargando..."}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        <section className="bg-white py-8">
          <div className="container mx-auto px-4">
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <TourImages 
                    images={images} 
                    title={tour?.title || tourId || ""}
                    mainImage={mainImage}
                  />
                </div>
                
                <Card>
                  <CardContent className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {tour?.title}
                    </h2>
                    <div className="flex items-center text-gray-600 text-sm mb-4 gap-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {tour?.duration}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {tour?.location || "Suiza"}
                      </div>
                      {tour?.max_people && (
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          Máx. {tour.max_people}
                        </div>
                      )}
                    </div>
                    <p className="text-gray-700">{tour?.description}</p>
                    
                    <Separator className="my-4" />
                    
                    <h3 className="text-lg font-semibold text-gray-900">
                      Características destacadas
                    </h3>
                    <ul className="list-disc list-inside text-gray-600">
                      {tour?.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                
                <TourItinerary stops={getItineraryStops()} />
                
                <TourMap />
                
                <Card>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h3 className="text-lg font-semibold">
                          Valoraciones de los clientes
                        </h3>
                        <p className="text-sm text-gray-500">
                          Opiniones de personas que han realizado este tour
                        </p>
                      </div>
                      <Button variant="outline">
                        Ver todas las valoraciones
                      </Button>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
                          <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium leading-none">
                              Sofía Martín
                            </h4>
                            <Badge variant="secondary">
                              <Star className="w-3 h-3 mr-1 fill-current" />
                              5.0
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Excelente tour, muy bien organizado y con un guía
                            muy amable.
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
                          <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium leading-none">
                              Javier Pérez
                            </h4>
                            <Badge variant="secondary">
                              <Star className="w-3 h-3 mr-1 fill-current" />
                              4.8
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Una experiencia inolvidable, los paisajes son
                            increíbles.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="lg:col-span-1">
                {tour && getTourPricingData() && (
                  <TourPricing {...getTourPricingData()!} />
                )}
                
                <Card className={cn(
                  "sticky top-[70px]",
                  isBookingFormSticky ? "sticky top-[70px]" : ""
                )}>
                  <CardContent>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                      Reserva tu tour
                    </h2>
                    
                    <Separator className="my-4" />
                    
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Selecciona una fecha
                      </h3>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-[240px] justify-start text-left font-normal",
                              !selectedDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {selectedDate ? (
                              format(selectedDate, "PPP", { locale: es })
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="center" side="bottom">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            disabled={filterDates}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Selecciona el tipo de tour
                      </h3>
                      <RadioGroup defaultValue="grupal" className="flex flex-col space-y-1" onValueChange={selectTourPlan}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="grupal" id="grupal" className="border-red-500" />
                          <Label htmlFor="grupal">Tour Grupal</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="privado" id="privado" className="border-red-500" />
                          <Label htmlFor="privado">Tour Privado</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <Button className="w-full bg-red-600 hover:bg-red-700 shadow-sm">
                      Reservar ahora
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Preguntas frecuentes
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Aquí encontrarás respuestas a las preguntas más comunes sobre
              nuestros tours.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardContent className="space-y-3">
                  <h3 className="text-xl font-semibold">
                    ¿Qué incluye el tour?
                  </h3>
                  <p className="text-gray-600">
                    El tour incluye transporte, guía turístico y entradas a los
                    lugares de interés.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="space-y-3">
                  <h3 className="text-xl font-semibold">
                    ¿Cómo puedo reservar?
                  </h3>
                  <p className="text-gray-600">
                    Puedes reservar a través de nuestra página web o
                    contactándonos directamente.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="space-y-3">
                  <h3 className="text-xl font-semibold">
                    ¿Qué debo llevar?
                  </h3>
                  <p className="text-gray-600">
                    Recomendamos llevar ropa cómoda, calzado adecuado y
                    protección solar.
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
