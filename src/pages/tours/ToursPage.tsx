
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ToursList } from "./components/ToursList";
import { TourFilters } from "./components/TourFilters";
import { TourSearch } from "./components/TourSearch";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";

// Tipos
export interface Tour {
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

export interface TourPlans {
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
              images: [
                "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
                "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png"
              ],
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
              images: [
                "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
                "/lovable-uploads/d9708b91-cb21-475b-b4d9-676eb58e52aa.png"
              ],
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
              image_url: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
              images: [
                "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
                "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
              ],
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
              images: [
                "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
                "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
                "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
              ],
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
              images: [
                "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png",
                "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg"
              ],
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
          
          // Asegurarse de que todos los tours tengan un campo "images"
          tours = [...tours, ...toursToAdd].map(tour => {
            // Si el tour no tiene images, pero tiene image_url, usamos esa como primera imagen
            if (!tour.images && tour.image_url) {
              return {
                ...tour,
                images: [tour.image_url]
              };
            }
            return tour;
          });
        }
        
        setTours(tours);
      } catch (error) {
        console.error("Error al cargar tours:", error);
        // Datos fallback con imágenes definidas correctamente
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
            images: [
              "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png"
            ],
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
            images: [
              "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg"
            ],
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
            image_url: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
            images: [
              "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg"
            ],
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
            image_url: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
            images: [
              "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg"
            ],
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
          content="Explora nuestra selección de tours privados y grupales en Suiza. Visita Zúrich, los Alpes Suizos, Appenzell y descubre experiencias personalizadas con guías locales expertos." 
        />
        <meta 
          name="keywords" 
          content="tours suiza, excursiones suiza, visitar zurich, alpes suizos, tours privados, tours grupales, tours personalizados" 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        {/* Hero section */}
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
        
        {/* Search and filters section */}
        <section className="bg-white py-4 sticky top-[64px] z-30 border-b shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Buscador */}
              <TourSearch 
                searchTerm={searchTerm} 
                setSearchTerm={setSearchTerm} 
              />
              
              <div className="flex gap-2">
                {/* Ordenamiento */}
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
                
                {/* Filtros */}
                <TourFilters 
                  selectedLocations={selectedLocations}
                  selectedDurations={selectedDurations}
                  priceRange={priceRange}
                  locations={locations}
                  durations={durations}
                  searchTerm={searchTerm}
                  handleLocationChange={handleLocationChange}
                  handleDurationChange={handleDurationChange}
                  hasActiveFilters={hasActiveFilters}
                  resetFilters={resetFilters}
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Tours list section */}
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
                
                {/* Todos los tours */}
                <TabsContent value="all" className="mt-0">
                  <ToursList 
                    loading={loading}
                    tours={filteredTours}
                    totalTours={tours.length}
                    container={container}
                    item={item}
                    tourPrices={tourPrices}
                    resetFilters={resetFilters}
                  />
                </TabsContent>
                
                {/* Tours grupales */}
                <TabsContent value="grupal" className="mt-0">
                  <ToursList 
                    loading={loading}
                    tours={filteredTours}
                    totalTours={tours.length}
                    container={container}
                    item={item}
                    tourPrices={tourPrices}
                    resetFilters={resetFilters}
                    showTotal={false}
                  />
                </TabsContent>
                
                {/* Tours privados */}
                <TabsContent value="privado" className="mt-0">
                  <ToursList 
                    loading={loading}
                    tours={filteredTours}
                    totalTours={tours.length}
                    container={container}
                    item={item}
                    tourPrices={tourPrices}
                    resetFilters={resetFilters}
                    showTotal={false}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
        
        {/* CTA section */}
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

export default Tours;
