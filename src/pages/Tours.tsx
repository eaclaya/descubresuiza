
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
    }
  };

  const locations = [
    "Zúrich", 
    "Alpes Suizos", 
    "Appenzell", 
    "Interlaken", 
    "Lucerna", 
    "Berna"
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
        let tours = [];
        
        if (data && data.length > 0) {
          zurichExists = data.some(tour => tour.title === "Tour de Zúrich" || tour.id === "zurich");
          alpesExists = data.some(tour => tour.title === "Tour de los Alpes Suizos" || tour.id === "alpes");
          appenzellExists = data.some(tour => tour.title === "Tour de Appenzell" || tour.id === "appenzell");
          packExists = data.some(tour => tour.title === "Pack Promocional 3 Tours Privados" || tour.id === "pack");
          tours = data;
        }
        
        if (!zurichExists || !alpesExists || !appenzellExists || !packExists) {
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
          
          const toursToAdd = defaultTours.filter(defaultTour => {
            if (defaultTour.id === "zurich" && zurichExists) return false;
            if (defaultTour.id === "alpes" && alpesExists) return false;
            if (defaultTour.id === "appenzell" && appenzellExists) return false;
            if (defaultTour.id === "pack" && packExists) return false;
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
          content="Explora nuestra selección de tours privados y grupales en Suiza. Visita Zúrich, Interlaken, los Alpes Suizos, las Cataratas del Rin, la fábrica de chocolate Lindt y mucho más con guías locales expertos." 
        />
        <meta 
          name="keywords" 
          content="tours suiza, excursiones suiza, visitar zurich, cataratas del rin, chocolate lindt, alpes suizos, tours privados, tours grupales" 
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
                  <Link to="/contacto" className="flex items-center">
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
                      <p className="text-gray-500 mb-4">No se encontraron tours privados que coincidan con tu búsqueda.</p>
                      <Button variant="outline" onClick={resetFilters}>Limpiar filtros</Button>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-gradient-to-r from-red-600 to-red-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.h2 
              className="text-3xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              ¿No encuentras el tour perfecto?
            </motion.h2>
            <motion.p 
              className="text-lg mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Podemos diseñar un tour personalizado que se adapte perfectamente a tus intereses, presupuesto y tiempo disponible. Nuestro equipo de guías locales expertos estará encantado de ayudarte.
            </motion.p>
            <motion.div 
              className="flex flex-wrap justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link to="/contacto">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 shadow-md">
                  Contáctanos para un tour personalizado
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700 hover:border-red-700">
                Ver preguntas frecuentes
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

interface TourCardProps {
  tour: Tour;
  pricing?: {
    group: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
  variants?: any;
}

const TourCard = ({ tour, pricing, variants }: TourCardProps) => {
  const displayPrice = tour.price;
  const displayRegularPrice = tour.regularPrice || (pricing?.group?.regular || displayPrice);
  const isDiscounted = displayRegularPrice > displayPrice;
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Lógica para añadir a favoritos
  };

  return (
    <motion.div variants={variants}>
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg group">
        <Link to={`/tour/${tour.id}`} className="relative">
          <AspectRatio ratio={3/2} className="relative overflow-hidden">
            <img 
              src={tour.image_url} 
              alt={tour.title} 
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </AspectRatio>
          
          <div className="absolute top-0 left-0 w-full p-3 flex justify-between items-start">
            <div className="flex gap-2">
              {tour.type && (
                <Badge className={`
                  ${tour.type === 'grupal' ? 'bg-blue-600' : 'bg-purple-600'} 
                  text-white hover:${tour.type === 'grupal' ? 'bg-blue-700' : 'bg-purple-700'}
                `}>
                  Tour {tour.type}
                </Badge>
              )}
              
              {isDiscounted && (
                <Badge className="bg-green-600 text-white hover:bg-green-700">
                  Oferta
                </Badge>
              )}
            </div>
            
            <button 
              onClick={handleFavoriteClick}
              className="bg-white/80 hover:bg-white rounded-full p-1.5 transition-colors duration-200 text-gray-600 hover:text-red-600"
              aria-label="Añadir a favoritos"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
          
          {(tour.rating && tour.rating > 0) && (
            <div className="absolute bottom-3 right-3">
              <Badge className="bg-amber-500/90 text-white hover:bg-amber-600 flex items-center gap-1 shadow-sm">
                <Star className="h-3 w-3 fill-white" />
                <span>{tour.rating.toFixed(1)}</span>
                {tour.reviewsCount && <span className="text-xs">({tour.reviewsCount})</span>}
              </Badge>
            </div>
          )}
        </Link>
        
        <CardContent className="p-6 flex-grow flex flex-col">
          <Link to={`/tour/${tour.id}`} className="group">
            <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2">{tour.title}</h3>
          </Link>
          
          <div className="flex items-center text-gray-600 text-sm mb-4 gap-4">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {tour.duration}
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {tour.location || "Suiza"}
            </div>
            {tour.max_people && (
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                Máx. {tour.max_people}
              </div>
            )}
          </div>
          
          <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{tour.description}</p>
          
          <div className="mt-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-baseline gap-2">
                <div className="font-bold text-xl text-red-600">
                  Desde {displayPrice} CHF
                </div>
                {isDiscounted && (
                  <span className="text-gray-500 text-sm line-through">{displayRegularPrice} CHF</span>
                )}
              </div>
              <div className="text-gray-500 text-sm">por persona</div>
            </div>
            
            <div className="space-y-2 mb-4">
              {tour.features?.slice(0, 3).map((feature, idx) => (
                <div key={idx} className="flex items-start text-sm">
                  <span className="text-green-600 mr-1.5 mt-0.5">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-4">
              <Link to={`/tour/${tour.id}`} className="block">
                <Button className="w-full bg-red-600 hover:bg-red-700 shadow-sm">
                  <ChevronDown className="h-4 w-4 mr-1.5" />
                  Ver detalles
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Tours;
