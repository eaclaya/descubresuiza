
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

// Tipos de Tour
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

// Planes de precios para cada tour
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
  
  // Planes de precios para el tour de Zurich
  const tourPrices: TourPlans = {
    "zurich": {
      group: { regular: 195, discount: 170 },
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
        
        // Asegurarse de que el tour de Zurich existe
        let zurichExists = false;
        let tours = [];
        
        if (data && data.length > 0) {
          zurichExists = data.some(tour => tour.title === "Tour de Zúrich" || tour.id === "zurich");
          tours = data;
        }
        
        // Si Zurich no existe en los datos, lo añadimos
        if (!zurichExists) {
          const defaultTours = [
            {
              id: "zurich",
              title: "Tour de Zúrich, Fábrica de Chocolate Lindt y Cataratas del Rin",
              description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza en un tour inolvidable que incluye la visita a la Fábrica de Chocolate Lindt y las impresionantes Cataratas del Rin.",
              price: 170,
              regularPrice: 195,
              duration: "8 horas",
              features: ["Visita a las Cataratas del Rin", "Recorrido a pie por Zúrich", "Visita a la Fábrica de Chocolate Lindt"],
              image_url: "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",
              images: [
                "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",
                "/lovable-uploads/e241a7f1-e20f-4d40-bee8-382f20309a85.png", 
                "/lovable-uploads/73d17189-e053-4a89-b3bb-d15935eb6052.png"
              ],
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
            }
          ];
          
          tours = [...tours, ...defaultTours];
        }
        
        setTours(tours);
      } catch (error) {
        console.error("Error al cargar tours:", error);
        // Cargar tours predeterminados en caso de error
        setTours([
          {
            id: "zurich",
            title: "Tour de Zúrich, Fábrica de Chocolate Lindt y Cataratas del Rin",
            description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura y gastronomía en un tour inolvidable que incluye la visita a la Fábrica de Chocolate Lindt y las impresionantes Cataratas del Rin.",
            price: 170,
            regularPrice: 195,
            duration: "8 horas",
            features: ["Visita a las Cataratas del Rin", "Recorrido a pie por Zúrich", "Visita a la Fábrica de Chocolate Lindt"],
            image_url: "/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png",
            type: "grupal",
            max_people: 7,
            rating: 4.9,
            reviewsCount: 28
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTours();
  }, []);
  
  // Filtrar por tipo y término de búsqueda
  const filterTours = () => {
    let filtered = [...tours];
    
    // Filtrar por tipo (grupal, privado, todos)
    if (activeTab !== "all") {
      filtered = filtered.filter(tour => tour.type === activeTab);
    }
    
    // Filtrar por término de búsqueda
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(tour => 
        tour.title.toLowerCase().includes(term) || 
        tour.description.toLowerCase().includes(term) ||
        (tour.features && tour.features.some(feature => feature.toLowerCase().includes(term)))
      );
    }
    
    // Ordenar tours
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
          // Extraer horas como número para ordenar
          const getHours = (duration: string) => {
            const match = duration.match(/(\d+)\s*(?:horas?|h)/i);
            return match ? parseInt(match[1]) : 24; // Valor por defecto si no se encuentra
          };
          return getHours(a.duration) - getHours(b.duration);
        });
        break;
      case "recommended":
      default:
        // Por defecto, los mejores valorados primero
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
        {/* Hero Section */}
        <section className="relative h-[50vh] bg-gradient-to-r from-red-600 to-red-700 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <img 
              src="/lovable-uploads/6b1baa40-a17f-466a-a2f0-c826dcf70a9c.png" 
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
        
        {/* Filtros y Búsqueda */}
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
        
        {/* Tours Section */}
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
        
        {/* CTA Section */}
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
            src={tour.images?.[0] || tour.image_url} 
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
          {tour.max_people && (
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              Máx. {tour.max_people}
            </div>
          )}
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            Suiza
          </div>
        </div>
        
        <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{tour.description}</p>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-2">
              <div className="font-bold text-xl">{displayPrice} CHF</div>
              {isDiscounted && (
                <div className="text-gray-500 text-sm line-through">{displayRegularPrice} CHF</div>
              )}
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
