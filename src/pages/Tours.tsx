
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users, Star, Search, Filter } from "lucide-react";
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
    }
  };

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
        let tours = [];
        
        if (data && data.length > 0) {
          zurichExists = data.some(tour => tour.title === "Tour de Zúrich" || tour.id === "zurich");
          alpesExists = data.some(tour => tour.title === "Tour de los Alpes Suizos" || tour.id === "alpes");
          appenzellExists = data.some(tour => tour.title === "Tour de Appenzell" || tour.id === "appenzell");
          tours = data;
        }
        
        if (!zurichExists || !alpesExists || !appenzellExists) {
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
              reviewsCount: 28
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
              reviewsCount: 15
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
              reviewsCount: 23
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
              reviewsCount: 19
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
              reviewsCount: 22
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
              reviewsCount: 16
            }
          ];
          
          const toursToAdd = defaultTours.filter(defaultTour => {
            if (defaultTour.id === "zurich" && zurichExists) return false;
            if (defaultTour.id === "alpes" && alpesExists) return false;
            if (defaultTour.id === "appenzell" && appenzellExists) return false;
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
            reviewsCount: 28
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
            reviewsCount: 22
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
            reviewsCount: 16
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
    
    if (activeTab !== "all") {
      filtered = filtered.filter(tour => tour.type === activeTab);
    }
    
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(tour => 
        tour.title.toLowerCase().includes(term) || 
        tour.description.toLowerCase().includes(term) ||
        (tour.features && tour.features.some(feature => feature.toLowerCase().includes(term)))
      );
    }
    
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
  
  const filteredTours = filterTours();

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
        <section className="relative h-[50vh] bg-gradient-to-r from-red-600 to-red-700 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <img 
              src="/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png" 
              alt="Suiza panorámica" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="container mx-auto px-4 h-full flex items-center relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Tours en Suiza</h1>
              <p className="text-xl md:text-2xl opacity-90 mb-8">
                Descubre la belleza de Suiza con nuestros tours guiados por expertos locales
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                  <Link to="#tours-section" className="flex items-center">
                    Ver todos los tours
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700">
                  <Link to="/contacto" className="flex items-center">
                    Solicitar tour personalizado
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        <section className="bg-white py-8 border-b">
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
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filtros
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        <section id="tours-section" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="flex justify-center mb-8">
                  <TabsList>
                    <TabsTrigger value="all">Todos los Tours</TabsTrigger>
                    <TabsTrigger value="grupal">Tours Grupales</TabsTrigger>
                    <TabsTrigger value="privado">Tours Privados</TabsTrigger>
                  </TabsList>
                </div>
                
                <TabsContent value="all" className="mt-0">
                  {loading ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
                    </div>
                  ) : filteredTours.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredTours.map((tour) => (
                        <TourCard 
                          key={tour.id} 
                          tour={tour} 
                          pricing={tourPrices[tour.id]}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500">No se encontraron tours que coincidan con tu búsqueda.</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="grupal" className="mt-0">
                  {loading ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
                    </div>
                  ) : filteredTours.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredTours.map((tour) => (
                        <TourCard 
                          key={tour.id} 
                          tour={tour} 
                          pricing={tourPrices[tour.id]}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500">No se encontraron tours grupales que coincidan con tu búsqueda.</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="privado" className="mt-0">
                  {loading ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
                    </div>
                  ) : filteredTours.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredTours.map((tour) => (
                        <TourCard 
                          key={tour.id} 
                          tour={tour}
                          pricing={tourPrices[tour.id]}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500">No se encontraron tours privados que coincidan con tu búsqueda.</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-gradient-to-r from-red-600 to-red-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">¿No encuentras el tour perfecto?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Podemos diseñar un tour personalizado que se adapte perfectamente a tus intereses, presupuesto y tiempo disponible. Nuestro equipo de guías locales expertos estará encantado de ayudarte.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contacto">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                  Contáctanos para un tour personalizado
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700">
                Ver preguntas frecuentes
              </Button>
            </div>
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
}

const TourCard = ({ tour, pricing }: TourCardProps) => {
  const displayPrice = tour.price;
  const displayRegularPrice = tour.regularPrice || (pricing?.group?.regular || displayPrice);
  const isDiscounted = displayRegularPrice > displayPrice;

  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <Link to={`/tour/${tour.id}`} className="relative">
        <AspectRatio ratio={3/2} className="relative overflow-hidden group">
          <img 
            src={tour.image_url} 
            alt={tour.title} 
            className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </AspectRatio>
        
        <div className="absolute top-0 left-0 w-full p-3 flex justify-between items-start">
          {tour.type && (
            <Badge className="bg-white text-gray-800">
              Tour {tour.type}
            </Badge>
          )}
          
          {isDiscounted && (
            <Badge className="bg-green-500 text-white">
              Oferta
            </Badge>
          )}
        </div>
        
        {(tour.rating && tour.rating > 0) && (
          <div className="absolute bottom-3 right-3">
            <Badge className="bg-white text-gray-800 flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span>{tour.rating.toFixed(1)}</span>
              {tour.reviewsCount && <span className="text-xs">({tour.reviewsCount})</span>}
            </Badge>
          </div>
        )}
      </Link>
      
      <CardContent className="p-6 flex-grow flex flex-col">
        <Link to={`/tour/${tour.id}`}>
          <h3 className="text-xl font-bold mb-2 hover:text-red-600 transition-colors">{tour.title}</h3>
        </Link>
        
        <div className="flex items-center text-gray-600 text-sm mb-4 gap-4">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {tour.duration}
          </div>
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            Suiza
          </div>
        </div>
        
        <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{tour.description}</p>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-2">
              <div className="font-bold text-xl">
                Oferta desde {displayPrice} CHF 
                <span className="text-gray-500 text-sm line-through ml-2">{displayRegularPrice} CHF</span>
              </div>
            </div>
            <div className="text-gray-500 text-sm">por persona</div>
          </div>
          
          <div className="space-y-2">
            {tour.features?.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-start text-sm">
                <span className="text-green-600 mr-1.5 mt-0.5">✓</span>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-4">
            <Link to={`/tour/${tour.id}`} className="block">
              <Button className="w-full bg-red-600 hover:bg-red-700">
                Ver detalles
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Tours;
