
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users, Star, Search, Filter, Sliders, X, ChevronDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetFooter,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface Tour {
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
}

interface TourPlans {
  [tourId: string]: {
    group: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
}

// Definición del componente TourCard
const TourCard = ({ 
  tour, 
  pricing, 
  variants 
}: { 
  tour: Tour; 
  pricing: TourPlans[string]; 
  variants: any;
}) => {
  return (
    <motion.div 
      className="h-full flex flex-col"
      variants={variants}
    >
      <Card className="overflow-hidden h-full flex flex-col">
        <div className="relative">
          <AspectRatio ratio={16/9}>
            <img 
              src={tour.image_url} 
              alt={tour.title} 
              className="object-cover w-full h-full"
            />
          </AspectRatio>
          {tour.regularPrice && tour.regularPrice > tour.price && (
            <Badge className="absolute top-2 right-2 bg-red-600">
              {Math.round((1 - tour.price / tour.regularPrice) * 100)}% DESCUENTO
            </Badge>
          )}
          {tour.type && (
            <Badge className="absolute top-2 left-2 bg-white text-black">
              {tour.type === "grupal" ? "Tour Grupal" : "Tour Privado"}
            </Badge>
          )}
        </div>
        
        <CardContent className="py-4 flex-grow">
          <div className="flex items-center space-x-1 text-yellow-500 mb-2">
            <Star className="fill-yellow-500 h-4 w-4" />
            <span className="font-medium">{tour.rating?.toFixed(1) || "Nuevo"}</span>
            {tour.reviewsCount && (
              <span className="text-gray-500 text-sm">({tour.reviewsCount} opiniones)</span>
            )}
          </div>
          
          <h3 className="text-xl font-bold mb-2 line-clamp-2">{tour.title}</h3>
          
          <div className="flex items-center text-gray-500 mb-3 text-sm gap-x-4">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" /> 
              <span>{tour.duration}</span>
            </div>
            {tour.max_people && (
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" /> 
                <span>Máx. {tour.max_people} pers.</span>
              </div>
            )}
            {tour.location && (
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" /> 
                <span>{tour.location}</span>
              </div>
            )}
          </div>
          
          <p className="text-gray-600 mb-4 line-clamp-3">{tour.description}</p>
          
          <div>
            <h4 className="font-medium text-sm mb-2">Incluye:</h4>
            <ul className="space-y-1">
              {tour.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start">
                  <span className="text-red-600 mr-2">✓</span>
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
              {tour.features.length > 3 && (
                <li className="text-sm text-gray-500 italic">
                  Y {tour.features.length - 3} más...
                </li>
              )}
            </ul>
          </div>
        </CardContent>
        
        <CardFooter className="pt-0 flex-col items-stretch border-t p-4 bg-gray-50 mt-auto">
          <div className="flex justify-between items-center mb-3">
            <div>
              <span className="text-2xl font-bold text-red-600">
                {tour.price} CHF
              </span>
              {tour.regularPrice && tour.regularPrice > tour.price && (
                <span className="text-gray-500 line-through ml-2 text-sm">
                  {tour.regularPrice} CHF
                </span>
              )}
            </div>
            <span className="text-sm text-gray-500">por persona</span>
          </div>
          
          <Button className="w-full bg-red-600 hover:bg-red-700">
            <Link to={`/tours/${tour.id}`} className="w-full flex justify-center">
              Ver detalles
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

const Tours = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("recommended");
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  
  const tourPrices: TourPlans = {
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
    },
    "personalizado": {
      group: { regular: 300, discount: 300 },
      private: { regular: 1000, discount: 1000 },
    }
  };

  const locations = [
    "Zúrich", 
    "Alpes Suizos", 
    "Appenzell"
  ];
  
  const durations = [
    "Medio día", 
    "1 día", 
    "2-3 días", 
    "Semana completa"
  ];

  useEffect(() => {
    const fetchTours = async () => {
      setLoading(true);
      
      try {
        const { data, error } = await supabase
          .from('tours')
          .select('*');
        
        if (error) {
          throw error;
        }
        
        let zurichExists = false;
        let alpesExists = false;
        let appenzellExists = false;
        let packExists = false;
        let personalizadoExists = false;
        let tours = [];
        
        if (data && data.length > 0) {
          zurichExists = data.some(tour => tour.title === "Tour de Zúrich" || tour.id === "zurich");
          alpesExists = data.some(tour => tour.title === "Tour de los Alpes Suizos" || tour.id === "alpes");
          appenzellExists = data.some(tour => tour.title === "Tour de Appenzell" || tour.id === "appenzell");
          packExists = data.some(tour => tour.title === "Pack Promocional 3 Tours Privados" || tour.id === "pack");
          personalizadoExists = data.some(tour => tour.title === "Tour Personalizado en Suiza" || tour.id === "personalizado");
          tours = data;
        }
        
        if (!zurichExists || !alpesExists || !appenzellExists || !packExists || !personalizadoExists) {
          const defaultTours = [
            {
              id: "zurich",
              title: "Tour de Zúrich",
              description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza en un tour inolvidable por la ciudad...",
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
              image_url: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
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
            },
            {
              id: "personalizado",
              title: "Tour Personalizado en Suiza",
              description: "Crea tu propia aventura en Suiza con nuestro servicio de tours personalizados a medida. Adaptamos cada detalle según tus preferencias y tiempo disponible.",
              price: 300,
              regularPrice: 300,
              duration: "Personalizable",
              features: [
                "Itinerario a medida", 
                "Guía privado multilingüe", 
                "Transporte exclusivo",
                "Experiencias únicas según tus intereses"
              ],
              image_url: "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
              type: "privado",
              max_people: 8,
              rating: 5.0,
              reviewsCount: 14,
              location: "Toda Suiza"
            }
          ];
          
          const toursToAdd = defaultTours.filter(defaultTour => {
            if (defaultTour.id === "zurich" && zurichExists) return false;
            if (defaultTour.id === "alpes" && alpesExists) return false;
            if (defaultTour.id === "appenzell" && appenzellExists) return false;
            if (defaultTour.id === "pack" && packExists) return false;
            if (defaultTour.id === "personalizado" && personalizadoExists) return false;
            return true;
          });
          
          tours = [...tours, ...toursToAdd];
        }
        
        setTours(tours);
      } catch (error) {
        console.error("Error al cargar tours:", error);
        setTours([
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
            image_url: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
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
          },
          {
            id: "personalizado",
            title: "Tour Personalizado en Suiza",
            description: "Crea tu propia aventura en Suiza con nuestro servicio de tours personalizados a medida. Adaptamos cada detalle según tus preferencias y tiempo disponible.",
            price: 300,
            regularPrice: 300,
            duration: "Personalizable",
            features: [
              "Itinerario a medida", 
              "Guía privado multilingüe", 
              "Transporte exclusivo",
              "Experiencias únicas según tus intereses"
            ],
            image_url: "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
            type: "privado",
            max_people: 8,
            rating: 5.0,
            reviewsCount: 14,
            location: "Toda Suiza"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTours();
  }, []);

  const filterTours = () => {
    let filtered = [...tours];
    
    // Filtrado por tipo (pestaña activa)
    if (activeTab !== "all") {
      filtered = filtered.filter(tour => tour.type === activeTab);
    }
    
    // Filtrado por término de búsqueda
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(tour => 
        tour.title.toLowerCase().includes(term) || 
        tour.description.toLowerCase().includes(term) ||
        (tour.features && tour.features.some(feature => feature.toLowerCase().includes(term)))
      );
    }
    
    // Filtrado por ubicación
    if (selectedLocations.length > 0) {
      filtered = filtered.filter(tour => 
        tour.location && selectedLocations.some(location => 
          tour.location?.includes(location)
        )
      );
    }
    
    // Filtrado por duración
    if (selectedDurations.length > 0) {
      filtered = filtered.filter(tour => {
        if (!tour.duration) return false;
        
        if (selectedDurations.includes("Medio día") && 
            (tour.duration.includes("horas") || tour.duration.includes("hora") || 
             parseFloat(tour.duration) < 6)) {
          return true;
        }
        
        if (selectedDurations.includes("1 día") && 
            (tour.duration.includes("1 día") || 
             (parseFloat(tour.duration) >= 6 && parseFloat(tour.duration) <= 12))) {
          return true;
        }
        
        if (selectedDurations.includes("2-3 días") && 
            (tour.duration.includes("2 día") || tour.duration.includes("3 día"))) {
          return true;
        }
        
        if (selectedDurations.includes("Semana completa") && 
            (parseFloat(tour.duration) >= 5)) {
          return true;
        }
        
        return false;
      });
    }
    
    // Filtrado por rango de precio
    filtered = filtered.filter(tour => 
      tour.price >= priceRange[0] && tour.price <= priceRange[1]
    );
    
    // Ordenamiento
    switch (sortOrder) {
      case "price_asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "duration":
        filtered.sort((a, b) => {
          const getHours = (duration: string) => {
            if (duration.includes("día")) {
              return parseInt(duration) * 24;
            }
            const match = duration.match(/(\d+)\s*(?:horas?|h)/i);
            return match ? parseInt(match[1]) : 24;
          };
          return getHours(a.duration) - getHours(b.duration);
        });
        break;
      case "recommended":
      default:
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
    }
    
    return filtered;
  };
  
  const handleLocationChange = (location: string) => {
    setSelectedLocations(prev => 
      prev.includes(location) 
        ? prev.filter(l => l !== location) 
        : [...prev, location]
    );
  };
  
  const handleDurationChange = (duration: string) => {
    setSelectedDurations(prev => 
      prev.includes(duration) 
        ? prev.filter(d => d !== duration) 
        : [...prev, duration]
    );
  };
  
  const resetFilters = () => {
    setSelectedLocations([]);
    setSelectedDurations([]);
    setPriceRange([0, 3000]);
    setSearchTerm("");
  };
  
  const filteredTours = filterTours();
  const hasActiveFilters = selectedLocations.length > 0 || selectedDurations.length > 0 || priceRange[0] > 0 || priceRange[1] < 3000 || searchTerm.trim() !== "";

  // Variantes para animación
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Tours en Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora nuestra selección de tours privados y grupales en Suiza. Visita Zúrich, los Alpes Suizos, Appenzell y descubre experiencias personalizadas con guías locales expertos." 
        />
        <meta 
          name="keywords" 
          content="tours suiza, excursiones suiza, visitar zurich, alpes suizos, tours privados, tours grupales, tours personalizados" 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        <section className="relative h-[60vh] bg-gradient-to-r from-red-600 to-red-700 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <img 
              src="/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png" 
              alt="Suiza panorámica" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="container mx-auto px-4 h-full flex items-center relative z-10">
            <motion.div 
              className="max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Tours en Suiza
              </motion.h1>
              <motion.p 
                className="text-xl md:text-2xl opacity-90 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Descubre la belleza de Suiza con nuestros tours guiados por expertos locales
              </motion.p>
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 shadow-lg">
                  <Link to="#tours-section" className="flex items-center">
                    Ver todos los tours
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700 hover:border-red-700">
                  <Link to="/tours/personalizado" className="flex items-center">
                    Solicitar tour personalizado
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
        
        <section className="bg-white py-4 sticky top-[64px] z-30 border-b shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input 
                  placeholder="Buscar tours..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="flex gap-2">
                <div className="w-full md:w-48">
                  <Select value={sortOrder} onValueChange={setSortOrder}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Ordenar por" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recommended">Recomendados</SelectItem>
                      <SelectItem value="price_asc">Precio: menor a mayor</SelectItem>
                      <SelectItem value="price_desc">Precio: mayor a menor</SelectItem>
                      <SelectItem value="rating">Mejor valorados</SelectItem>
                      <SelectItem value="duration">Duración</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2 relative">
                      <Sliders className="h-4 w-4" />
                      Filtros
                      {hasActiveFilters && (
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white rounded-full text-xs flex items-center justify-center">
                          {selectedLocations.length + selectedDurations.length + (priceRange[0] > 0 || priceRange[1] < 3000 ? 1 : 0) + (searchTerm.trim() !== "" ? 1 : 0)}
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent>
                    <SheetHeader>
                      <SheetTitle>Filtrar Tours</SheetTitle>
                      <SheetDescription>
                        Ajusta tus preferencias para encontrar el tour perfecto.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="py-4">
                      <ScrollArea className="h-[70vh]">
                        <div className="space-y-6 pr-4">
                          {/* Filtro por ubicación */}
                          <div>
                            <h3 className="text-lg font-medium mb-3">Ubicación</h3>
                            <div className="space-y-2">
                              {locations.map(location => (
                                <div key={location} className="flex items-center space-x-2">
                                  <Checkbox 
                                    id={`location-${location}`} 
                                    checked={selectedLocations.includes(location)}
                                    onCheckedChange={() => handleLocationChange(location)}
                                  />
                                  <Label htmlFor={`location-${location}`} className="cursor-pointer">{location}</Label>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <Separator />
                          
                          {/* Filtro por duración */}
                          <div>
                            <h3 className="text-lg font-medium mb-3">Duración</h3>
                            <div className="space-y-2">
                              {durations.map(duration => (
                                <div key={duration} className="flex items-center space-x-2">
                                  <Checkbox 
                                    id={`duration-${duration}`} 
                                    checked={selectedDurations.includes(duration)}
                                    onCheckedChange={() => handleDurationChange(duration)}
                                  />
                                  <Label htmlFor={`duration-${duration}`} className="cursor-pointer">{duration}</Label>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <Separator />
                          
                          {/* Filtro por rango de precio */}
                          <div>
                            <h3 className="text-lg font-medium mb-3">Rango de precio</h3>
                            <div className="flex items-center justify-between mb-2">
                              <div className="bg-gray-100 px-3 py-1.5 rounded-md border">
                                <span className="font-medium text-gray-800">{priceRange[0]} CHF</span>
                              </div>
                              <span className="text-gray-400">hasta</span>
                              <div className="bg-gray-100 px-3 py-1.5 rounded-md border">
                                <span className="font-medium text-gray-800">{priceRange[1]} CHF</span>
                              </div>
                            </div>
                            <div className="py-4">
                              {/* Aquí iría un componente Slider que no implementamos por simplicidad */}
                              <p className="text-sm text-gray-500 italic">
                                Nota: En esta versión demostrativa, el rango de precio es fijo.
                              </p>
                            </div>
                          </div>
                        </div>
                      </ScrollArea>
                    </div>
                    <SheetFooter className="flex flex-row justify-between sm:justify-between gap-2 border-t pt-4">
                      <Button variant="outline" onClick={resetFilters} className="flex-1">
                        Limpiar filtros
                      </Button>
                      <SheetClose asChild>
                        <Button className="flex-1 bg-red-600 hover:bg-red-700">Aplicar filtros</Button>
                      </SheetClose>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </section>
        
        <section id="tours-section" className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="flex justify-center mb-8">
                  <TabsList className="bg-white shadow-sm">
                    <TabsTrigger value="all" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Todos los Tours</TabsTrigger>
                    <TabsTrigger value="grupal" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Tours Grupales</TabsTrigger>
                    <TabsTrigger value="privado" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Tours Privados</TabsTrigger>
                  </TabsList>
                </div>
                
                <TabsContent value="all" className="mt-0">
                  {loading ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
                    </div>
                  ) : filteredTours.length > 0 ? (
                    <motion.div 
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                      variants={container}
                      initial="hidden"
                      animate="show"
                    >
                      {filteredTours.map((tour) => (
                        <TourCard 
                          key={tour.id} 
                          tour={tour} 
                          pricing={tourPrices[tour.id]}
                          variants={item}
                        />
                      ))}
                    </motion.div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500 mb-4">No se encontraron tours que coincidan con tu búsqueda.</p>
                      <Button variant="outline" onClick={resetFilters}>Limpiar filtros</Button>
                    </div>
                  )}
                  
                  {filteredTours.length > 0 && (
                    <div className="flex justify-center mt-8">
                      <p className="text-gray-500">
                        Mostrando {filteredTours.length} de {tours.length} tours disponibles
                      </p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="grupal" className="mt-0">
                  {loading ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
                    </div>
                  ) : filteredTours.length > 0 ? (
                    <motion.div 
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                      variants={container}
                      initial="hidden"
                      animate="show"
                    >
                      {filteredTours
                        .filter(tour => tour.type === "grupal")
                        .map((tour) => (
                          <TourCard 
                            key={tour.id} 
                            tour={tour} 
                            pricing={tourPrices[tour.id]}
                            variants={item}
                          />
                        ))}
                    </motion.div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500 mb-4">No se encontraron tours grupales que coincidan con tu búsqueda.</p>
                      <Button variant="outline" onClick={resetFilters}>Limpiar filtros</Button>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="privado" className="mt-0">
                  {loading ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
                    </div>
                  ) : filteredTours.length > 0 ? (
                    <motion.div 
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                      variants={container}
                      initial="hidden"
                      animate="show"
                    >
                      {filteredTours
                        .filter(tour => tour.type === "privado")
                        .map((tour) => (
                          <TourCard 
                            key={tour.id} 
                            tour={tour} 
                            pricing={tourPrices[tour.id]}
                            variants={item}
                          />
                        ))}
                    </motion.div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500 mb-4">No se encontraron tours privados que coincidan con tu búsqueda.</p>
                      <Button variant="outline" onClick={resetFilters}>Limpiar filtros</Button>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Tours;
