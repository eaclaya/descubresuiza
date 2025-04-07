
import React from "react";
import { 
  CalendarCheck, 
  Clock, 
  MapPin, 
  Info, 
  Star, 
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Camera,
  Coffee,
  Bus,
  Wifi,
  Snowflake,
  ThumbsUp,
  X
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Separator } from "@/components/ui/separator";
import { 
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { motion } from "framer-motion";

export interface ItineraryStop {
  id: string;
  title: string;
  duration: string;
  description: string;
  imageUrl?: string;
  rating?: number;
  reviewCount?: number;
  includesEntry?: boolean;
}

interface TourItineraryProps {
  stops: ItineraryStop[];
  includedServices?: string[];
  notIncludedServices?: string[];
  totalDuration?: string;
}

const TourItinerary: React.FC<TourItineraryProps> = ({ 
  stops,
  includedServices = [
    "Conexión Wi-Fi a bordo",
    "Vehículo con aire acondicionado",
    "Guía conductor y atención personalizada",
    "Recogida en el hotel",
    "Entrada a la Fábrica de Chocolate Lindt"
  ],
  notIncludedServices = [
    "Almuerzo",
    "Propina"
  ],
  totalDuration = "8 horas"
}) => {
  const [expandedStops, setExpandedStops] = React.useState<{[key: string]: boolean}>({});

  const toggleStop = (stopId: string) => {
    setExpandedStops(prev => ({
      ...prev,
      [stopId]: !prev[stopId]
    }));
  };

  // Renderizar estrellas con valor decimal
  const renderRating = (rating: number = 0) => {
    // Si no hay rating, no mostramos estrellas
    if (!rating) return null;
    
    return (
      <div className="flex items-center">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => {
            const difference = rating - (star - 1);
            
            if (difference >= 1) {
              // Estrella completa
              return <Star key={star} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />;
            } else if (difference > 0 && difference < 1) {
              // La última estrella es parcial, utilizamos un truco visual
              return (
                <div key={star} className="relative">
                  <Star className="h-3.5 w-3.5 text-gray-300" />
                  <div className="absolute top-0 left-0 overflow-hidden" style={{ width: `${difference * 100}%` }}>
                    <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                  </div>
                </div>
              );
            } else {
              // Estrella vacía
              return <Star key={star} className="h-3.5 w-3.5 text-gray-300" />;
            }
          })}
        </div>
        <span className="ml-1 text-gray-700 text-xs font-medium">{rating.toFixed(1)}</span>
        {!!rating && (
          <span className="text-gray-500 text-xs ml-1">
            {rating >= 4.8 ? "Excelente" : rating >= 4.5 ? "Muy bueno" : rating >= 4.0 ? "Bueno" : "Regular"}
          </span>
        )}
      </div>
    );
  };

  // Mapa de iconos para servicios incluidos/no incluidos
  const serviceIcons: Record<string, React.ReactNode> = {
    "Conexión Wi-Fi a bordo": <Wifi className="h-4 w-4 text-green-600" />,
    "Vehículo con aire acondicionado": <Snowflake className="h-4 w-4 text-green-600" />,
    "Guía conductor y atención personalizada": <ThumbsUp className="h-4 w-4 text-green-600" />,
    "Recogida en el hotel": <Bus className="h-4 w-4 text-green-600" />,
    "Entrada a la Fábrica de Chocolate Lindt": <CheckCircle2 className="h-4 w-4 text-green-600" />,
    "Almuerzo": <Coffee className="h-4 w-4 text-gray-400" />,
    "Propina": <Info className="h-4 w-4 text-gray-400" />,
    "Sesión fotográfica profesional": <Camera className="h-4 w-4 text-green-600" />,
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Itinerario</h2>
        <Badge variant="outline" className="flex items-center gap-1 py-1 border-red-200 bg-red-50 text-red-700">
          <CalendarCheck className="h-3.5 w-3.5" /> {totalDuration}
        </Badge>
      </div>
      
      <div className="relative">
        {/* Línea vertical del itinerario */}
        <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-gradient-to-b from-red-500 via-red-300 to-red-100"></div>
        
        {stops.map((stop, index) => (
          <motion.div 
            key={stop.id} 
            className="relative mb-8 last:mb-0"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div className="flex">
              {/* Círculo numerado */}
              <div className="z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white font-medium text-sm shadow-md">
                {index + 1}
              </div>
              
              {/* Contenido de la parada */}
              <Card className="ml-4 flex-1 border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 bg-white">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    {stop.imageUrl && (
                      <div className="w-full md:w-1/3 overflow-hidden rounded-md">
                        <AspectRatio ratio={4/3} className="group">
                          <img 
                            src={stop.imageUrl} 
                            alt={stop.title}
                            className="h-full w-full object-cover rounded-md transition-transform duration-500 ease-in-out group-hover:scale-110"
                          />
                        </AspectRatio>
                      </div>
                    )}
                    
                    <div className="w-full md:w-2/3">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg text-gray-900">{stop.title}</h3>
                            {stop.includesEntry && (
                              <Badge variant="secondary" className="text-xs bg-green-100 text-green-800 hover:bg-green-200">Entrada incluida</Badge>
                            )}
                          </div>
                          
                          {stop.rating && (
                            <div className="flex items-center mt-1">
                              {renderRating(stop.rating)}
                              {stop.reviewCount && (
                                <span className="text-gray-500 ml-1 text-xs">
                                  ({stop.reviewCount.toLocaleString()} reseñas)
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center">
                          <Badge variant="outline" className="flex items-center gap-1 border-blue-200 bg-blue-50 text-blue-700">
                            <Clock className="h-3 w-3" /> {stop.duration}
                          </Badge>
                        </div>
                      </div>
                      
                      <Collapsible
                        open={expandedStops[stop.id]}
                        onOpenChange={() => toggleStop(stop.id)}
                        className="mt-3"
                      >
                        <CollapsibleContent className="text-gray-700 text-sm mt-2">
                          <p>{stop.description}</p>
                        </CollapsibleContent>
                        
                        <CollapsibleTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="w-full mt-2 text-red-600 hover:text-red-700 hover:bg-red-50 p-1 h-auto flex items-center justify-center"
                          >
                            {expandedStops[stop.id] ? (
                              <>
                                <ChevronUp className="h-4 w-4 mr-1" />
                                <span>Ver menos</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown className="h-4 w-4 mr-1" />
                                <span>Más información sobre {stop.title}</span>
                              </>
                            )}
                          </Button>
                        </CollapsibleTrigger>
                      </Collapsible>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        ))}
        
        <motion.div 
          className="relative pt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: stops.length * 0.1 }}
        >
          <div className="flex">
            <div className="z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-600 text-white font-medium text-sm shadow-md">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="ml-4 flex-1">
              <p className="font-medium text-green-600">Volverás al punto de partida</p>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold mb-3 flex items-center">
          <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
          Lo que está incluido:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {includedServices.map((service, index) => (
            <motion.div 
              key={index} 
              className="flex items-center gap-3 bg-green-50 p-2 rounded-md"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              {serviceIcons[service] || <CheckCircle2 className="h-5 w-5 text-green-600" />}
              <span>{service}</span>
            </motion.div>
          ))}
        </div>
        
        <Separator className="my-4" />
        
        <h3 className="text-lg font-semibold mb-3 flex items-center">
          <X className="h-5 w-5 text-red-500 mr-2" />
          Lo que no está incluido:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {notIncludedServices.map((service, index) => (
            <motion.div 
              key={index} 
              className="flex items-center gap-3 bg-gray-50 p-2 rounded-md"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              {serviceIcons[service] || <Info className="h-5 w-5 text-gray-400" />}
              <span>{service}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TourItinerary;
