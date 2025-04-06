
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

// Tipos de Tour
interface Tour {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  image_url: string;
  type?: string;
  max_people?: number;
}

const Tours = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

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
        
        if (data && data.length > 0) {
          zurichExists = data.some(tour => tour.title === "Tour de Zúrich" || tour.id === "zurich");
          setTours(data);
        } else {
          // Si no hay datos, configuramos tours predeterminados
          setTours([
            {
              id: "zurich",
              title: "Tour de Zúrich",
              description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza en un tour inolvidable por la ciudad financiera más importante de Suiza.",
              price: 170,
              duration: "1 día",
              features: ["Visita a las Cascadas del Rin", "Recorrido a pie por Zúrich", "Visita a la Fábrica de Chocolate Lindt"],
              image_url: "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
              type: "grupal",
              max_people: 7
            },
            {
              id: "interlaken",
              title: "Tour de Interlaken",
              description: "Explora Interlaken, la puerta de entrada a los Alpes suizos, y maravíllate con sus impresionantes paisajes y actividades al aire libre.",
              price: 190,
              duration: "1 día",
              features: ["Recorrido por el centro de Interlaken", "Visita al mirador de Harder Kulm", "Experiencia en barco por el lago Brienz"],
              image_url: "https://images.unsplash.com/photo-1520100021585-8231b16c5221?q=80&w=1170",
              type: "grupal",
              max_people: 6
            },
            {
              id: "lucerna",
              title: "Tour de Lucerna",
              description: "Visita la encantadora ciudad de Lucerna, con su famoso Puente de la Capilla y la impresionante vista del monte Pilatus.",
              price: 160,
              duration: "1 día",
              features: ["Visita al Puente de la Capilla", "Paseo en barco por el lago", "Recorrido por el casco antiguo"],
              image_url: "https://images.unsplash.com/photo-1574368726242-9d7ca8802d3f?q=80&w=1170",
              type: "privado",
              max_people: 4
            }
          ]);
        }
      } catch (error) {
        console.error("Error al cargar tours:", error);
        // Cargar tours predeterminados en caso de error
        setTours([
          {
            id: "zurich",
            title: "Tour de Zúrich",
            description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza en un tour inolvidable por la ciudad financiera más importante de Suiza.",
            price: 170,
            duration: "1 día",
            features: ["Visita a las Cascadas del Rin", "Recorrido a pie por Zúrich", "Visita a la Fábrica de Chocolate Lindt"],
            image_url: "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
            type: "grupal",
            max_people: 7
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTours();
  }, []);
  
  const filteredTours = activeTab === "all" 
    ? tours 
    : tours.filter(tour => tour.type === activeTab);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Tours en Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora nuestra selección de tours privados y grupales en Suiza. Visita Zúrich, Interlaken, los Alpes Suizos y mucho más con guías locales expertos." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Tours en Suiza</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Descubre la belleza de Suiza con nuestros tours guiados por expertos locales
            </p>
          </div>
        </section>
        
        {/* Tours Section */}
        <section className="py-16 bg-gray-50">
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
                        <TourCard key={tour.id} tour={tour} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500">No se encontraron tours disponibles.</p>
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
                        <TourCard key={tour.id} tour={tour} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500">No se encontraron tours grupales disponibles.</p>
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
                        <TourCard key={tour.id} tour={tour} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500">No se encontraron tours privados disponibles.</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">¿No encuentras el tour perfecto?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Podemos diseñar un tour personalizado que se adapte perfectamente a tus intereses, presupuesto y tiempo disponible.
            </p>
            <Link to="/contacto">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Contáctanos para un tour personalizado
              </Button>
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

const TourCard = ({ tour }: { tour: Tour }) => {
  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <div className="relative aspect-[3/2] overflow-hidden">
        <img 
          src={tour.image_url} 
          alt={tour.title} 
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
        />
        {tour.type && (
          <Badge className="absolute top-3 right-3 bg-white text-gray-800">
            Tour {tour.type}
          </Badge>
        )}
      </div>
      <CardContent className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold mb-2">{tour.title}</h3>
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
        </div>
        <p className="text-gray-600 mb-4 flex-grow">{tour.description}</p>
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="font-bold text-xl">{tour.price} CHF</div>
            <div className="text-gray-500 text-sm">por persona</div>
          </div>
          <Link to={`/tour/${tour.id}`} className="block">
            <Button className="w-full bg-red-600 hover:bg-red-700">
              Ver detalles
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default Tours;
